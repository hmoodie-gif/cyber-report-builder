# Censys Platform queries: how many are in the wild

## How to use

- Run each query in the Censys Platform search (not legacy Search 2.0). Record the host count and, separately, the web-property count. Write down the date, because counts move by hundreds in days.
- Every query below is written against the **host** dataset (`host.services.endpoints.http.*`). The web-property twin swaps that prefix for `web.endpoints.http.*`. Censys's own ARTEX query uses both joined by `or`, so run both for ARTEX.
- Nothing here has been run. "Vendor-published" means Censys or another scanner published the string; it does not mean we have tested it in our account. Where a field name is a guess, the query says so.
- Per CenQL docs: `:` is a case-insensitive tokenised match, `=` is exact and case-sensitive, `=~` is a regex that is case-sensitive unless it starts with `(?i)`, and `^` and `$` are allowed only at the very start and end of a regex (https://docs.censys.com/docs/censys-query-language, https://docs.censys.com/docs/platform-regex-cenql).

## Summary

| Framework | Confidence | Record |
|---|---|---|
| ARTEX (and titled forks) | High (Censys-published) | Hosts, web properties, count on port 8787, count via threat label, count excluding AS54600 and AS138415 |
| Cairn | Medium (repo defaults plus RST Cloud title warning) | Hosts with title and body marker; hosts with title only (noisy, for comparison) |
| CyberStrikeAI | Medium (repo title and port) | Hosts by title; hosts on 8080 |
| PentAGI | Medium (repo title; certificate issuer from RST Cloud) | Hosts by title; hosts by certificate issuer; hosts on 8443 |
| HexStrike AI | Low | Hosts by threat label (name untested); hosts on 8888 with Werkzeug |
| Strix | Low | Hosts by title "Strix Results" (expect near zero) |
| Villager | Low | Hosts with 25989 and 37695 open |
| Hermes Agent | Low | Hosts by title "Hermes Agent - Dashboard" |
| PentestGPT / HalberdStrike | None | n/a |
| Sub2API, New API (context only) | Medium (repo titles and ports) | Hosts by title; overlap with ARTEX query |
| OpenClaw | None | n/a |

## ARTEX and forks

```
(web.endpoints.http.html_title=~"^ARTEX[ :—]" and web.endpoints.http.body: "_next/static") or (host.services.endpoints.http.html_title =~ "^ARTEX[ :—]" and host.services.endpoints.http.body: "_next/static")
```

**Provenance.** (a) Verbatim from Censys's own query [censys2026artex, §7]. Censys reports "As of November 3, 2026, this matches **1,465 hosts**" [censys2026artex, §7]. It says users can also see the "threat label **ARTEX** for hosts and web properties" [censys2026artex, §7], which gives a second route:

```
host.services.threats.name: "ARTEX"
```

The field `host.services.threats.name` is documented (https://docs.censys.com/docs/platform-host-dataset). The value `ARTEX` is taken from the Censys prose, not from a tested query (untested guess on exact casing). RST Cloud's own Censys figure of 1,261 hosts "tagged with ARTEX software" [rstcloud2026aiharnesses, §11] suggests the label exists.

**Known titles (corpus).** "ARTEX — 自主渗透测试控制台" (em dash) [rstcloud2026aiharnesses, §7.1]; "ARTEX: Autonomous Penetration Testing Console" [rstcloud2026aiharnesses, §7.1]; "Agent Security Workbench" [rstcloud2026aiharnesses, §7.1]; "ScopeWeaver — Autonomous Penetration Testing Console", "AegisLoop — 攻防安全运营", "ARTEX v2 · Agent Security Workbench", "ARTEX: 자율 침투 테스트 콘솔" [rstcloud2026aiharnesses, §13]. Hunt.io saw 21 title strings, 19 relevant, in English, Chinese, Korean, Japanese, Russian, Portuguese and Vietnamese [hunt2026artexinfrastructure, §16]. Censys names "ARTEX MX" and "ARTEX v2 · Agent Security Workbench" [censys2026artex, §7].

**Other ARTEX fingerprints (corpus).**
- HTTP Basic: `WWW-Authenticate: Basic realm="ARTEX"` [unit422026artextimely, §1.3]. RST Cloud says 96 ARTEX hosts show only this challenge, with no title [rstcloud2026aiharnesses, §13].
- Certificate issuer organisation `ARTEX`, subject CN the IP, 10-year validity; Hunt.io found 19 IPs this way [hunt2026artexinfrastructure, §13].
- Default port 8787 [rstcloud2026aiharnesses, §7.1; jiwoochris2026artexdetections, §9]. Censys: "8787, the ARTEX default (1,931 endpoints)" [censys2026artex, §7].

**Over-counts.** Authorised red teams running the published code; lookalike pages and honeypots; the Next.js `_next/static` marker is generic, so the regex title is doing the work. Censys's own caveat: hosts sharing a provisioning template inflate the count ("Excluding them leaves about 815 ARTEX deployments") [censys2026artex, §7]. Hosts are not operators.

**Under-counts.** Retitled forks, a lower-case title (the regex is case-sensitive; RST Cloud saw "artex — 自主渗透测试控制台"), consoles behind Basic auth, and non-default ports not indexed by Censys.

**Tighten (default port, same service).** Untested syntax, modelled on the documented `host.services: (port = "22" and protocol = "SSH")`:

```
host.services: (port = 8787 and endpoints.http.html_title =~ "^ARTEX[ :—]" and endpoints.http.body: "_next/static")
```

For a hosting-clean count, add `and not host.autonomous_system.asn: {54600, 138415}` (the two netblocks Censys flags [censys2026artex, §7]).

**Loosen (case, forks, Basic auth).**

```
host.services.endpoints.http.html_title =~ "(?i)artex|scopeweaver|aegisloop"
or host.services.banner: "realm=\"ARTEX\""
```

`host.services.banner` is an untested guess. A documented web-property equivalent is `web.endpoints.banner` (https://docs.censys.com/docs/platform-application-endpoint-data); how the `WWW-Authenticate` header tokenises there is unconfirmed. Tangora PTaaS, Horda, Meze and Bob Research Labs are named as rebrands [asec2026artexcopycat, §3] but none of their titles is quoted in the corpus. Adding `Horda` or `Meze` as title terms will pull in unrelated pages. Do not add ScopeSentry: it is a separate asset-scanner product [baarai2026artexwiki, front matter].

## Cairn

```
host.services.endpoints.http.html_title = "Cairn" and host.services.endpoints.http.body: "alpine.min.js"
```

**Provenance.**
- (b) Repo source: `index.html` has `<title>Cairn</title>`, `<link rel="icon" href="/static/favicon.svg">` and `<script defer src="/static/vendor/alpine.min.js">`; FastAPI app title is "Cairn". https://github.com/oritera/Cairn (path `cairn/src/cairn/server/static/index.html`, `app.py`). The README says the server starts "on port `8000`".
- (a) Port 8000, no authentication [rstcloud2026aiharnesses, §3]; Shodan `product:"Cairn"`, or title `Cairn` with `server: uvicorn` [rstcloud2026aiharnesses, §7.1]; port 8000 in NorForge's panel IOC table [norforge2026insidecairn, IOC table].
- RST Cloud warns that title alone is noise: `title:"Cairn"` returned 407 hosts and only 56 were Cairn [rstcloud2026aiharnesses, §7.1]. Hence the body marker.
- `alpine.min.js` as a body token is an untested guess about how Censys tokenises `/static/vendor/alpine.min.js`. Fallback: `host.services.endpoints.http.body =~ "static/vendor/alpine\.min\.js"`.

**Over-counts.** Other apps using Alpine.js and titled "Cairn"; hosts on 8000 that only mention Cairn.

**Under-counts.** Forks and products built on Cairn under other titles: VulnFlow IoT, WorkerAnt, Zero, cf作战平台, "Cairn · 事实图谱协同探索", "Cairn（中文界面）" [rstcloud2026aiharnesses, §13]. These are found by template code, which RST Cloud deliberately does not publish [rstcloud2026aiharnesses, §7.1]. Also the repo version may differ from deployed versions.

**Tighten.** `host.services: (port = 8000 and endpoints.http.html_title = "Cairn")` plus `and host.services.software.product: "uvicorn"` (the last field is an untested guess; `host.services.software: (product = ...)` is documented in general form).

**Loosen.** `host.services.endpoints.http.html_title =~ "(?i)^cairn"` (drops the body marker; expect noise per RST Cloud). For comparison, RST Cloud cites Censys at 30 Cairn consoles on 2 Nov 2026 [rstcloud2026aiharnesses, §11], and Shodan plus Netlas merged gave 56.

## CyberStrikeAI

```
host.services.endpoints.http.html_title = "CyberStrikeAI"
```

**Provenance.**
- (b) Repo: `web/templates/index.html` has `<title>CyberStrikeAI</title>` and icon `/static/favicon.ico?v=20260728`; default `server.port` 8080, HTTPS with a local self-signed certificate; admin password printed once at first start. https://github.com/Ed1s0nZ/CyberStrikeAI (redirects to AIPentest/CyberStrikeAI at the time of checking), `config.yaml`, README.
- (a) Unit 42 counted "1,323 internet-facing hosts running CyberStrikeAI" as of October 2026 [unit422026redteamingtools, §2]. It does not say how it found them. AhnLab found it on 15 ARTEX-linked systems [ahnlab2026artexevolution F2]. Censys reports it sharing hosts with ARTEX on 70 hosts [censys2026artex, §8].
- The login page may carry a different title from the dashboard template (untested guess that they match).

**Over-counts.** Authorised testers; the GitHub project is popular. **Under-counts.** Retitled builds; hosts on non-default ports; a login page with another title. If Censys has a threat label, `host.services.threats.name: "CyberStrikeAI"` is the cheaper route (name untested guess).

**Tighten.** `host.services: (port = 8080 and endpoints.http.html_title = "CyberStrikeAI")` (untested syntax). **Loosen.** `host.services.endpoints.http.html_title: "CyberStrikeAI"` (tokenised, case-insensitive) or the threat label.

## PentAGI

```
host.services.endpoints.http.html_title = "PentAGI"
```

**Provenance.**
- (b) Repo: frontend `index.html` has `<title>PentAGI</title>`; default `SERVER_PORT=8443` with `SERVER_USE_SSL=true`; default login `admin@pentagi.com` / `admin`; favicon files under `/favicon/`. https://github.com/vxcontrol/pentagi (`.env.example`, `docker-compose.yml`, README).
- (a) Default port 8443, React SPA, self-signed TLS, login with default credentials [rstcloud2026aiharnesses, §3]; certificate issuer CN `PentAGI CA` [rstcloud2026aiharnesses, §7.1]; Shodan `http.favicon.hash:-1596753120` and Netlas SHA-256 `2a620e3c5f7b49dfc6f5278352607f7931f8c38ef9d4689908af65538dd95366` [rstcloud2026aiharnesses, §7.1]. RST Cloud cites Censys at 506 PentAGI consoles on 2 Nov 2026 [rstcloud2026aiharnesses, §11].

**Certificate route (untested field names).**

```
host.services.cert.parsed.issuer_dn: "PentAGI CA"
```

`cert.parsed.issuer_dn` is a documented certificate full-text target; the `host.services.cert.` prefix and the match on "PentAGI CA" are untested guesses.

**Favicon route.** The Shodan value cannot be converted to a Censys hash without the favicon file. The Censys field is `web.endpoints.http.favicons.hash_sha256` (https://community.censys.com/censys-platform-use-cases-findings-and-queries-59/cool-query-of-the-week-may-22-2025-possible-impersonations-of-facebook-login-pages-304). If the Netlas value is a SHA-256 of the raw file it may match; this is an untested guess:

```
web.endpoints.http.favicons.hash_sha256: "2a620e3c5f7b49dfc6f5278352607f7931f8c38ef9d4689908af65538dd95366"
```

To be sure, download PentAGI's favicon from the repo, hash it with SHA-256 and fill in `<VALUE>`. The host-side field `host.services.endpoints.http.favicons.hash_sha256` is inferred by analogy.

**Over-counts.** Lookalike pages that copy the stock favicon (RST Cloud excluded a prompt-explainer page by hand [rstcloud2026aiharnesses, §15]); authorised users. **Under-counts.** Renamed builds "AI Pentest", "Specter", "xhackai", "PentestAI", "天融信 AI渗透测试系统" [rstcloud2026aiharnesses, §13]; about 31% of hosts run only on non-default ports, with clusters on 8666 and 8765 [rstcloud2026aiharnesses, §13].

**Tighten.** Title AND certificate route, or `host.services: (port = 8443 and endpoints.http.html_title = "PentAGI")`. **Loosen.** Title OR certificate route OR favicon route; or `host.services.threats.name: "PentAGI"` (Censys names PentAGI as a companion detection [censys2026artex, §8]; label string untested).

## HexStrike AI

```
host.services.threats.name: "HexStrike AI"
```

**Provenance.** Censys lists HexStrike AI among other detections on ARTEX hosts [censys2026artex, §8]; the label string is an untested guess. Repo (b): Flask server, default port 8888 (`HEXSTRIKE_PORT`, `--port`), binds `0.0.0.0`, `GET /health` returns JSON with the message "HexStrike AI Tools API Server is operational". https://github.com/0x4m4/hexstrike-ai (`hexstrike_server.py`). No HTML title or authentication.

**Port inconsistency.** Acronis saw "HexStrike AI on port 8000" [acronis2026bossai, §10], not 8888.

**Fallback.**

```
host.services.port = 8888 and host.services.banner: "Werkzeug"
```

Untested; very noisy (any Flask app on 8888). **Over-counts.** Unrelated Flask apps; honeypots. **Under-counts.** Everything on other ports; the root path is probably not an HTML page, so `/health` may not be indexed. **Tighten.** Add `host.services.endpoints.http.body: "HexStrike"` (untested). **Loosen.** Drop the banner term and use the threat label only.

## Strix

```
host.services.endpoints.http.html_title = "Strix Results"
```

**Provenance.** (b) Repo: the `strix view` dashboard `index.html` has `<title>Strix Results</title>`; it binds `127.0.0.1` by default, uses a random port (`--port` default 0) and a tokened link, and is exposed only with `--host 0.0.0.0`. https://github.com/usestrix/strix (`strix/interface/viewer/frontend/index.html`) and https://docs.strix.ai/usage/viewer (docs page checked via the repo's `docs/usage/viewer.mdx`). Strix's use by an attacker is documented [gambit2026retailers, §4], but no corpus source gives an exposed-panel fingerprint.

**Over-counts.** Near none expected. **Under-counts.** Almost everything: no fixed port, token-gated pages may not return a title. Expect a zero or tiny count and report it as "not measurable this way".

## Villager

```
host.services.port = 25989 and host.services.port = 37695
```

**Provenance.** (a) "MCP Client Service (Port 25989)", "Kali Driver (Port 1611)", "Browser Automation (Port 8080)" [straiker2025villager, §9, §10]; "FastAPI interface at port 37695" [straiker2025villager, §11]. Whether `and` across two port values matches one host with both is untested. A single-service version uses the documented `host.services: (port = ... and ...)` form.

**Over-counts.** Unknown. A host with both high ports is likely rare, but nothing in the corpus says how a Villager deployment looks to a scanner. **Under-counts.** Operators who firewall the control ports. The source is 2025 package analysis, not exposure data. **Tighten.** Add port 1611. **Loosen.** Either of 25989 or 37695 alone (noisy). No title or favicon is known.

## Hermes Agent

```
host.services.endpoints.http.html_title = "Hermes Agent - Dashboard"
```

**Provenance.** (b) Repo: `web/index.html` has `<title>Hermes Agent - Dashboard</title>`; `hermes_cli/web_server.py` is launched with `python -m hermes_cli.main web [--port 8080]` (the 8080 is a usage example; no default port was confirmed). https://github.com/NousResearch/hermes-agent. The corpus describes a Hermes web console [gambit2026retailers, §3] but gives no fingerprint.

**Over-counts.** Hermes is a general-purpose assistant, so exposure is not attack use; do not label these hosts as attack frameworks. **Under-counts.** Dashboards bound to localhost (the common case), retitled builds, and the Telegram gateway mode, which has no web surface. **Tighten.** None known. **Loosen.** `host.services.endpoints.http.html_title: "Hermes Agent"`.

## PentestGPT and HalberdStrike

No query. PentestGPT's README describes a terminal and Docker workflow with no server UI (https://github.com/GreyDGL/PentestGPT). HalberdStrike appears in the corpus as a vulnerability-report tool [acronis2026bossai, §10]; a public repo (kuaiyelink/HalberdStrike) exists but its README could not be read and no web console was confirmed.

## Supporting infrastructure

**Sub2API.**

```
host.services.endpoints.http.html_title =~ "^Sub2API"
```

(b) Repo `frontend/index.html`: `<title>Sub2API - AI API Gateway</title>`; `deploy/config.example.yaml` server port 8080. https://github.com/Wei-Shaw/sub2api. (a) Sub2API gateway on TCP 8080 beside a `realm="ARTEX"` server [unit422026artextimely, §1.4]; AhnLab found it on 252 ARTEX-linked systems [ahnlab2026artexevolution F2]. Over-counts: every legitimate relay operator; this is context, not an attack-tool count. Under-counts: admin-customised site names (the title is a setting, untested guess). Tighten: add port 8080. Loosen: `html_title: "Sub2API"`.

**New API.** `host.services.endpoints.http.html_title = "New API"` with default port 3000 (b: https://github.com/QuantumNous/new-api, `web/index.html` title "New API", README port 3000). Censys found New API on 18 and CLIProxyAPI on 19 ARTEX hosts [censys2026artex, §8]. Very large legitimate base; only the overlap with the ARTEX query is meaningful:

```
host.services.endpoints.http.html_title = "New API" and host.services.threats.name: "ARTEX"
```

**CLIProxyAPI, other relays.** No fingerprint was checked. Use the Censys label count only if it appears in the host's labels (untested).

## Combined query

Hosts only; run the `web.endpoints.http.*` twin by replacing the prefix. High and medium confidence families only; HexStrike, Strix, Villager and Hermes are left out because their fingerprints are weak.

```
(host.services.endpoints.http.html_title =~ "^ARTEX[ :—]" and host.services.endpoints.http.body: "_next/static")
or (host.services.endpoints.http.html_title = "Cairn" and host.services.endpoints.http.body: "alpine.min.js")
or host.services.endpoints.http.html_title = "CyberStrikeAI"
or host.services.endpoints.http.html_title = "PentAGI"
```

Label-based alternative (every name is an untested guess):

```
host.services.threats.name: {"ARTEX", "PentAGI", "CyberStrikeAI", "HexStrike AI", "Cairn"}
```

Record the combined count and each family's count; the sum of families will exceed the combined host count because of co-location (21 ARTEX and CyberStrikeAI hosts per Unit 42 [unit422026redteamingtools, §2]; 70 per Censys [censys2026artex, §8]). Do not add counts from different vendors or dates; RST Cloud notes it could not deduplicate Censys against its own data [rstcloud2026aiharnesses, §11].

## Hosting aggregation fields

Run each query through the Aggregation Report Builder (https://docs.censys.com/docs/platform-report-builder) or the aggregate API (https://docs.censys.com/reference/v3-globaldata-search-aggregate), one field at a time.

| Breakdown | Field | Status |
|---|---|---|
| ASN | `host.autonomous_system.asn` | In the host record example; path not named in docs |
| Network name | `host.autonomous_system.name` | In the host record example; path not named in docs |
| Organisation | `host.autonomous_system.organization` | Referenced by the `org` alias; confirm in the report builder |
| Country | `host.location.country`, `host.location.country_code` | Documented (`host.location.country="United States"`) |
| Port | `host.services.port` | Documented |
| Co-located threats (C2, tunnels, other frameworks) | `host.services.threats.name` | Documented; example value "Cobalt Strike" |
| Host labels (type, cloud or hosting) | `host.labels.value` | Documented; the list of values (including any cloud or hosting label) was not found, so aggregate it first and read the buckets |
| Co-located software | `host.services.software.product` | Untested guess based on `host.services.software: (product = ...)` |

Co-location test, as Censys did (155 of 1,465 ARTEX hosts [censys2026artex, §8]): append `and host.services.threats.name: *` to any query above; `:*` matches any non-zero value. Hosting concentration to check: AS54600 (PEG Tech) and AS138415 (Yancy Limited) for ARTEX [censys2026artex, §7]; AS398823 for PentAGI [rstcloud2026aiharnesses, §12]. Country shows where the server sits, not the operator.

## Not fingerprinted

- **PentestGPT:** terminal and Docker tool with no server UI.
- **HalberdStrike:** no console fingerprint in the corpus or the repo files that could be read.
- **OpenClaw:** appears only as a builder or C2 on ports 80 and 443 in one case [acronis2026bossai, §10]; no title, port or favicon was checked.
- **CLIProxyAPI and other model relays:** only a Censys count on ARTEX hosts [censys2026artex, §8]; no fingerprint checked.
- **Strix, Villager, Hermes Agent, HexStrike AI:** queries given but low confidence; defaults are localhost, random or shared ports, or the corpus gives only ports from malware analysis.
- **Tangora PTaaS, Horda, Meze, Bob Research Labs:** named as ARTEX rebrands [asec2026artexcopycat, §3] but no title is quoted anywhere in the corpus.
- **Page-code (template) fingerprints for Cairn, ARTEX and PentAGI forks:** RST Cloud found forks this way but withholds the strings [rstcloud2026aiharnesses, §7.1].
- **Legacy Search 2.0 equivalents:** not added; the old field prefix is `services.http.response.*` (for example `services.http.response.html_title`), but this was not verified against the legacy docs.
