---
title: "trumprx.gov: PostHog, input-masking off"
tags: [claim, "status/confirmed"]
type: claim
status: confirmed
aliases: ["trumprx.gov runs PostHog with input-masking off and persistent profiles"]
---

# trumprx.gov runs PostHog with input-masking off and persistent per-person profiles

## Evidence
- The live site's PostHog config shows `maskAllInputs:false` and `person_profiles:always`, meaning typed inputs (e.g. drug searches) can be captured and tied to persistent profiles. — *Source: live JavaScript inspection; via [[The Drey Dossier]]*
- The site's `privacy-policy.txt` names PostHog explicitly. — *Source: trumprx.gov `privacy-policy.txt`; via [[The Drey Dossier]]*

## Involves
[[trumprx.gov]] · [[PostHog]] · [[The Drey Dossier]]

## Counter-evidence
None known. Drey rates this her strongest privacy finding because the site's own privacy policy documents the configuration.
