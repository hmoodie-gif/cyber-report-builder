# ATT&CK ID check of the ARTEX extracts, 27 November 2026

Run for CTI rules audit item ATK-05. `attack_validate` was run against ATT&CK v20.0 (Enterprise) over every `attack_techniques` ID in `artex/cti/extract/*.json`: 68 distinct IDs as printed by the sources. **Nothing was changed or removed.** These are suggestions for Heath. The extracts record IDs as printed, so they stay as they are (extraction spec).

| Result | IDs | Suggestion |
|---|---|---|
| OK | 61 Enterprise IDs (T1005 … T1651) | None |
| Invalid format | `T11558.003` "Steal or Forge Kerberos Tickets: Kerberoasting" (`fbi2026artexflash`, p. 5) | Looks like a typo in the FBI FLASH for **T1558.003 Kerberoasting** (valid in v20.0). Map the behaviour to T1558.003 in any TIA mapping, and keep the printed ID in the extract |
| Not ATT&CK | `AML.T0040`, `AML.T0043`, `AML.T0048`, `AML.T0051`, `AML.T0052`, `AML.T0054` (`zscaler2026globalaicampaign`, §17) | These use the MITRE ATLAS prefix, which the local toolkit does not index. Several of the names do not match ATLAS technique names as we know them, so the source may have coined them. Check against ATLAS before citing; don't cite them as ATT&CK |

A mapping of the ARTEX research (`working-drafts/2026-11-artex-grouping-assessment/attack/mappings.csv`) has not been made yet. When it is, every row passes `attack_validate` and confidence uses `attack/docs/confidence-scale.md`.
