---
title: "AutoMonitor tracking script on federal sites"
tags: [claim, "status/confirmed"]
type: claim
status: confirmed
aliases: ["NDS serves a 540-line AutoMonitor tracking script loaded on federal sites"]
---

# NDS serves a ~540-line behavioral-tracking script (AutoMonitor) from its own infrastructure, loaded on federal sites

## Evidence
- The script is live and publicly fetchable (HTTP 200) from `cdn.infra.ndstudio.gov`; its SHA256 is confirmed and its behavior reverse-engineered. — *Source: live fetch of the script URL; via [[The Drey Dossier]]*
- It posts data to `analytics.infra.ndstudio.gov`, a separate proprietary behavioral pipeline. — *Source: [[The Drey Dossier]] (script behavior analysis)*

## Involves
[[National Design Studio]] · [[AutoMonitor]] · [[The Drey Dossier]]

## Counter-evidence
None known. The script's purpose is inferred from its code; exact data retention and downstream use are not publicly documented.
