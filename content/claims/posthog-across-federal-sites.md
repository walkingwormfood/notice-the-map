---
title: "PostHog across federal .gov sites"
tags: [claim, "status/confirmed"]
type: claim
status: confirmed
aliases: ["PostHog analytics appears across multiple federal .gov sites"]
---

# PostHog analytics appears on multiple federal .gov sites

## Evidence
- The PostHog SDK and init calls are confirmed in the JavaScript bundles of [[realfood.gov]], [[techforce.gov]], and [[trumpaccounts.gov]] (the last even on a 403 page). — *Source: JavaScript bundle inspection; via [[The Drey Dossier]]*
- realfood.gov's PostHog setup includes the session recorder. — *Source: [[The Drey Dossier]]*

## Involves
[[PostHog]] · [[realfood.gov]] · [[techforce.gov]] · [[trumpaccounts.gov]] · [[The Drey Dossier]]

## Counter-evidence
trumpaccounts.gov is registered to the Treasury, not the EOP — so not every PostHog site is an EOP/NDS site. The common thread is the analytics vendor, not a single owner.
