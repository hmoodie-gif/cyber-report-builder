"""Unit tests for the Vulnerability check (engine/vulns.py). Run: python -I tests/test_vulns.py (check_all.py runs it too)."""
import importlib.util
import sys
import unittest
from pathlib import Path

_spec = importlib.util.spec_from_file_location("vulns", Path(__file__).resolve().parents[1] / "engine" / "vulns.py")
vulns = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(vulns)

MANIFEST = {"types": [{"k": "finding", "role": "finding"}, {"k": "vuln", "role": "vulnerability"}]}


def run(cards, manifest=MANIFEST):
    data, note = vulns.add_vulnerability_cards(manifest, {"cards": cards})
    return {c.get("id"): c for c in data["cards"]}, note


def fact(card, label):
    return next((f[1] for f in card.get("facts", []) if f[0] == label), None)


class FindCves(unittest.TestCase):
    def test_finds_and_normalises(self):
        self.assertEqual(vulns.find_cves("uses cve-2015-5374 and CVE‑2024‑50692 (twice: CVE-2015-5374)"), ["CVE-2015-5374", "CVE-2024-50692"])

    def test_ignores_too_short_or_long_ids(self):
        self.assertEqual(vulns.find_cves("CVE-2015-537 CVE-15-5374 CVE-2015-12345678"), [])


class Cvss(unittest.TestCase):
    def test_v31_vectors_score_by_the_formula(self):
        for vec, want in [("CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H", 9.8), ("CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H", 10.0),
                          ("CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N", 6.1), ("CVSS:3.0/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H", 7.8),
                          ("CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:N/A:N", 5.9), ("CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:N", 0.0)]:
            self.assertEqual(vulns.score_v3(vec), want, vec)

    def test_other_versions_are_not_scored(self):
        self.assertIsNone(vulns.score_v3("AV:N/AC:L/Au:N/C:P/I:P/A:P"))
        self.assertIsNone(vulns.score_v3("CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N"))

    def test_rating(self):
        self.assertEqual([vulns.rating(x) for x in (0.0, 3.9, 4.0, 7.0, 8.9, 9.0, 10.0)], ["None", "Low", "Medium", "High", "High", "Critical", "Critical"])
        self.assertEqual(vulns.rating(7.0, "2.0"), "High")

    def test_stated_scores(self):
        for text, want in [("CVSS 9.8", (9.8, "")), ("a CVSS v3.1 base score of 7.5", (7.5, "3.1")), ("CVSSv3 score: 10.0", (10.0, "3")),
                           ("(CVSS 3.1: 8.8)", (8.8, "3.1")), ("CVSS 4.3", (4.3, "")), ("CVSS 2.0 score 7.8", (7.8, "2.0"))]:
            got = vulns.find_cvss(text)
            self.assertEqual((got[0]["score"], got[0]["version"]), want, text)

    def test_no_score_without_a_number_after_cvss(self):
        self.assertEqual(vulns.find_cvss("15 percent of CVSS scores were wrong"), [])

    def test_a_version_named_alone_is_not_a_score(self):
        self.assertEqual(vulns.find_cvss("a CVSS 4.0 vector was published"), [])
        self.assertEqual(vulns.find_cvss("scored under CVSS v3.1 by the vendor"), [])

    def test_several_scores_each_with_its_version(self):
        got = [(x["score"], x["version"]) for x in vulns.find_cvss("CVSS: 7.5 (v2) and 9.8 (v3.1)")]
        self.assertEqual(got, [(7.5, "2"), (9.8, "3.1")])

    def test_v2_vector_kept_not_scored(self):
        got = vulns.find_cvss("rated AV:N/AC:L/Au:N/C:C/I:C/A:C by ICS-CERT")
        self.assertEqual((got[0]["vector"], got[0]["version"]), ("AV:N/AC:L/Au:N/C:C/I:C/A:C", "2.0"))
        self.assertIsNone(vulns.score_v3(got[0]["vector"]))

    def test_vector_with_version(self):
        got = vulns.find_cvss("rated CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H by the vendor")
        self.assertEqual(got[0]["vector"], "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H")
        self.assertEqual(got[0]["version"], "3.1")


class Check(unittest.TestCase):
    def test_one_card_per_cve_referring_to_each_card_that_names_it(self):
        out, note = run([{"id": "F1", "type": "finding", "title": "DoS uses CVE-2015-5374", "body": "", "src": ["eset2017"]},
                         {"id": "F2", "type": "finding", "title": "Relay crash", "body": "Again cve-2015-5374.", "src": ["dragos2019"]}])
        v = out["CVE-2015-5374"]
        self.assertEqual((v["type"], v["title"], v["refs"], v["src"]), ("vuln", "CVE-2015-5374", ["F1", "F2"], ["dragos2019", "eset2017"]))
        self.assertEqual(v["links"][0]["url"], "https://nvd.nist.gov/vuln/detail/CVE-2015-5374")
        self.assertIn("No CVSS score stated", v["sub"])
        self.assertIn("1 CVE", note)

    def test_other_cards_are_unchanged(self):
        cards = [{"id": "F1", "type": "finding", "title": "CVE-2015-5374", "body": "x"}]
        out, _ = run([dict(c) for c in cards])
        self.assertEqual(out["F1"], cards[0])

    def test_quote_comes_verbatim_from_a_quoted_card_that_names_it(self):
        out, _ = run([{"id": "F1", "type": "finding", "title": "t", "body": "CVE-2024-50692", "quote": "other words"},
                      {"id": "Q1", "type": "finding", "title": "t", "body": "", "quote": "static and global due to CVE-2024-50692.", "citation": "[forescout2025sundown, p. 28]", "loc": "p. 28"}])
        v = out["CVE-2024-50692"]
        self.assertEqual((v["quote"], v["citation"]), ("static and global due to CVE-2024-50692.", "[forescout2025sundown, p. 28]"))

    def test_scans_quotes_and_facts(self):
        out, _ = run([{"id": "A", "type": "finding", "title": "t", "body": "", "quotes": [{"text": "CVE-2025-31324 exploited", "src": "x"}]},
                      {"id": "B", "type": "finding", "title": "t", "body": "", "facts": [["CVE", "CVE-2023-3595"]]}])
        self.assertEqual(sorted(k for k in out if k.startswith("CVE")), ["CVE-2023-3595", "CVE-2025-31324"])

    def test_score_attached_only_when_the_sentence_names_one_cve(self):
        out, _ = run([{"id": "F1", "type": "finding", "title": "t", "body": "CVE-2024-50692 has a CVSS score of 9.8. CVE-2024-50694 and CVE-2024-50692 together score CVSS 10.0."}])
        self.assertEqual(fact(out["CVE-2024-50692"], "CVSS score"), "9.8 (F1)")
        self.assertIsNone(fact(out["CVE-2024-50694"], "CVSS score"))
        self.assertEqual(out["CVE-2024-50692"]["sub"], "CVSS 9.8 · Critical")

    def test_vector_scored_and_mismatch_flagged(self):
        out, _ = run([{"id": "F1", "type": "finding", "title": "t", "body": "CVE-2021-0001 scores CVSS 9.1 (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H)."}])
        v = out["CVE-2021-0001"]
        self.assertEqual(fact(v, "CVSS vector"), "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H")
        self.assertEqual(fact(v, "Score from the vector"), "9.8")
        self.assertIn("differs", fact(v, "Check"))

    def test_conflicting_scores_listed_and_flagged(self):
        out, _ = run([{"id": "F1", "type": "finding", "title": "t", "body": "CVE-2021-0002 has CVSS 7.5."},
                      {"id": "F2", "type": "finding", "title": "t", "body": "CVE-2021-0002 has CVSS 9.8."}])
        v = out["CVE-2021-0002"]
        self.assertEqual(fact(v, "CVSS score"), "7.5 (F1); 9.8 (F2)")
        self.assertIn("different scores", fact(v, "Check"))
        self.assertEqual(v["sub"], "CVSS 7.5 to 9.8 · scores differ")

    def test_scores_of_different_versions_are_not_a_conflict(self):
        out, _ = run([{"id": "F1", "type": "finding", "title": "t", "body": "CVE-2021-0003 has CVSS v2 score 7.8."},
                      {"id": "F2", "type": "finding", "title": "t", "body": "CVE-2021-0003 rates CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H."}])
        self.assertIsNone(fact(out["CVE-2021-0003"], "Check"))

    def test_one_score_per_version_reads_as_both(self):
        out, _ = run([{"id": "F1", "type": "finding", "title": "t", "body": "CVE-2021-0004 has CVSS: 7.5 (v2) and 9.8 (v3.1)."}])
        self.assertEqual(out["CVE-2021-0004"]["sub"], "CVSS 7.5 (v2) · CVSS 9.8 (v3.1)")

    def test_quote_may_come_from_a_cards_quotes_list(self):
        out, _ = run([{"id": "A", "type": "finding", "title": "t", "body": "", "quotes": [{"text": "CVE-2025-31324 exploited", "src": "Interface 8-K"}]}])
        self.assertEqual((out["CVE-2025-31324"]["quote"], out["CVE-2025-31324"]["source"]), ("CVE-2025-31324 exploited", "Interface 8-K"))

    def test_input_cards_are_not_changed_in_place(self):
        own = {"id": "CVE-2015-5374", "type": "vuln", "title": "x", "body": ""}
        vulns.add_vulnerability_cards(MANIFEST, {"cards": [own, {"id": "F1", "type": "finding", "title": "CVE-2015-5374", "body": ""}]})
        self.assertNotIn("refs", own)

    def test_card_without_an_id_is_left_for_the_validator(self):
        out, _ = run([{"type": "finding", "title": "CVE-2015-5374", "body": ""}])
        self.assertNotIn("CVE-2015-5374", out)

    def test_pack_card_with_a_cve_id_is_kept_and_completed(self):
        out, _ = run([{"id": "CVE-2015-5374", "type": "vuln", "title": "Siemens SIPROTEC DoS", "body": "Pack's own."},
                      {"id": "F1", "type": "finding", "title": "uses CVE-2015-5374", "body": ""}])
        v = out["CVE-2015-5374"]
        self.assertEqual((v["title"], v["body"]), ("Siemens SIPROTEC DoS", "Pack's own."))
        self.assertEqual(v["refs"], ["F1"])

    def test_no_vulnerability_type_adds_nothing_and_says_so(self):
        cards = [{"id": "F1", "type": "finding", "title": "CVE-2015-5374", "body": ""}]
        data, note = vulns.add_vulnerability_cards({"types": [{"k": "finding", "role": "finding"}]}, {"cards": cards})
        self.assertEqual(len(data["cards"]), 1)
        self.assertIn("no type with role 'vulnerability'", note)

    def test_nothing_found_is_quiet(self):
        _, note = run([{"id": "F1", "type": "finding", "title": "none", "body": ""}])
        self.assertEqual(note, "")


if __name__ == "__main__":
    sys.exit(0 if unittest.main(exit=False, verbosity=1).result.wasSuccessful() else 1)
