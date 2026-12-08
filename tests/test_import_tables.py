"""Unit tests for tables in import_draft.py (#158): a Markdown table becomes a Table element. Run: python -I tests/test_import_tables.py (check_all.py runs it too)."""
import importlib.util
import unittest
from pathlib import Path

_spec = importlib.util.spec_from_file_location("import_draft", Path(__file__).resolve().parents[1] / "import_draft.py")
imp = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(imp)

TABLE = "| Actor | Sector |\n| --- | :---: |\n| A | Water |"


def elements(md):
    _, sections, _ = imp.to_draft(md, imp.card_index([]), "d")
    return [e for s in sections for e in s["elements"]]


class ImportTables(unittest.TestCase):
    def test_table_block_is_a_table_element(self):
        els = elements(f"## One\n\nBefore.\n\n{TABLE}\n\nAfter.\n\n## Two\n\nText.")
        self.assertEqual([e["kind"] for e in els], ["note", "table", "note", "note"])
        self.assertEqual(els[1]["md"], TABLE)
        self.assertEqual(els[1]["caption"], "")
        self.assertNotIn("wide", els[1])

    def test_wide_marker_and_caption(self):
        els = elements(f"## One\n\n<!-- table: wide -->\n{TABLE}\n\n*Incidents by sector*\n\n## Two\n\nText.")
        t = els[0]
        self.assertEqual(t["kind"], "table")
        self.assertTrue(t["wide"])
        self.assertEqual(t["caption"], "Incidents by sector")
        self.assertEqual(t["md"], TABLE)
        self.assertEqual([e["kind"] for e in els], ["table", "note"])

    def test_marker_without_a_table_is_dropped(self):
        els = elements("## One\n\n<!-- table: wide -->\n\nJust text.\n\n## Two\n\nMore.")
        self.assertEqual([e.get("text") for e in els], ["Just text.", "More."])

    def test_pipes_without_a_separator_stay_a_paragraph(self):
        els = elements("## One\n\n| a | b |\n| c | d |\n\n## Two\n\nText.")
        self.assertEqual(els[0]["kind"], "note")

    def test_italic_line_after_a_paragraph_is_not_a_caption(self):
        els = elements("## One\n\nText.\n\n*Emphasis*\n\n## Two\n\nMore.")
        self.assertEqual([e["kind"] for e in els], ["note", "note", "note"])


if __name__ == "__main__":
    unittest.main()
