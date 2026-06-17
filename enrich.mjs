// One-off vault enrichment: add short `title:` to claims + `tags:` (kind + status/type) to every note.
// Operates on the VAULT (source of truth). Idempotent: skips files that already have a `tags:` line.
import { readFileSync, writeFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const VAULT = "C:/Users/walki/notice-the-map"

const titles = {
  // NDS cluster
  "passports-eop-owned": "passports.gov is EOP-owned, not State",
  "hogan-login-gov-expansion": "Hogan: NDS → login.gov → passports/licenses",
  "automonitor-surveillance-pipeline": "AutoMonitor tracking script on federal sites",
  "trumprx-posthog-unmasked": "trumprx.gov: PostHog, input-masking off",
  "posthog-across-federal-sites": "PostHog across federal .gov sites",
  "posthog-no-contracts-no-fedramp": "PostHog: no contract, no FedRAMP",
  "posthog-names-usg-customer": "PostHog lists a USG studio as customer",
  "nds-registered-before-eo14338": "ndstudio.gov registered 1 day before EO 14338",
  "nds-zero-pias-sorns": "Zero PIAs/SORNs for NDS programs",
  "nds-vote-gov-vs-doj": "NDS vote.gov preview vs DOJ court claim",
  "fbi-kirk-tipline-preview": "NDS FBI tip-line preview (root unregistered)",
  "gebbia-tesla-coi": "Gebbia leads NDS + active Tesla seat",
  "akash-bobba-usadf-contact": "@ndstudio.gov is USADF's security contact",
  "nds-oracle-solstice-unverified": "NDS–Oracle 'Solstice' link (unverified)",
  // NYT / Epstein cluster
  "nyt-situation-room-secret-meetings": "Secret Situation Room meetings on Epstein",
  "doj-fbi-no-client-list-memo": "DOJ/FBI 'no client list' memo (Jul 2025)",
  "bondi-client-list-reversal": "Bondi: 'list on my desk' → none exists",
  "bondi-roosevelt-room-binders": "Bondi's Roosevelt Room 'Epstein' binders",
  "wsj-birthday-card": "WSJ: Trump's lewd Epstein birthday card",
  "trump-flights-on-epstein-jet": "Trump flew Epstein's jet 8× (1993–96)",
  "files-38000-references": "Files reference Trump 38,000+ times",
  "bongino-opposed-memo-exploded": "Bongino erupted; 'Trump's Iran-Contra'",
  "vance-pushed-release": "Vance pushed release; 'conspiracy theorist'",
  "blanche-interviewed-maxwell-moved": "Blanche interviewed Maxwell; she's moved",
  "trump-scolded-kirk": "Trump scolded Charlie Kirk over Epstein",
  "overwhelm-magasphere-website": "Plan: 'overwhelm the MAGAsphere' site",
  "epstein-files-transparency-act-passed": "Transparency Act forces release (Nov 2025)",
  "nipplegate-ransome-allegation": "The Ransome 'Jen' allegation (unverified)",
  "epstein-polls-sixth-issue": "Epstein = #6 voter issue (Fabrizio memo)",
  // Kiriakou
  "kiriakou-third-tranche-withheld": "Kiriakou: ~3M+ Epstein pages withheld",
  "kiriakou-epstein-mossad-access-agent": "Kiriakou: Epstein a Mossad 'access agent'",
  "supra-government-three-layer-theory": "The 'supra-government' three-layer theory",
  "dorey-simulate-society": "Dorey: elites can 'simulate society'",
  // Dorey / Candace
  "dorey-ai-chatbot-lied-musk-tweet": "Grok denied then confirmed Musk's tweet",
  "dorey-melania-introduction-theory": "Dorey's 'pure spec' Melania-intro theory",
  "candace-butler-investigation-question": "Candace: 'was Butler staged?'",
  "candace-hansel-foia-unusual-response": "Candace's Hansel/Fort Huachuca FOIA",
  // MisterQuigley
  "quigley-schrodingers-jew": "Quigley: 'Schrödinger's Jew'",
  "quigley-antisemitism-legal-function": "Quigley: antisemitism-as-racism's function",
  "quigley-zionism-is-default": "Quigley: Zionism is the default, not fringe",
  "quigley-jewish-nonprofit-funding-pipeline": "Quigley: US nonprofit → Israel pipeline",
  "quigley-blowback-prediction": "Quigley's 'blowback' prediction (not advocacy)",
  "quigley-ethics-over-tribe": "Quigley: choose morality over tribe",
  "quigley-no-unconditional-right-to-exist": "Quigley: no unconditional 'right to exist'",
  "quigley-israel-funded-hamas": "Quigley: Israel funded/propped up Hamas",
  "quigley-holocaust-instrumentalized": "Quigley: the Holocaust instrumentalized",
  "quigley-mossad-monitoring-claim": "Quigley: 'monitored from Israel' / 'not suicidal'",
  "quigley-evil-is-human-not-supernatural": "Quigley: evil is human, not supernatural",
  "quigley-epstein-israeli-asset": "Quigley: Epstein an Israeli intel asset",
  "quigley-identity-as-shield": "Quigley: Jewish identity as a shield for power",
}

function fmField(fm, key) {
  const m = fm.match(new RegExp("^" + key + ":\\s*(\\S+)", "m"))
  return m ? m[1] : null
}

function enrich(path, id, isClaim) {
  let txt = readFileSync(path, "utf8")
  if (!txt.startsWith("---")) { return "skip(no-fm): " + id }
  const end = txt.indexOf("\n---", 3)
  if (end < 0) return "skip(bad-fm): " + id
  let fm = txt.slice(3, end)
  if (/^tags:/m.test(fm)) return "skip(has-tags): " + id

  const type = fmField(fm, "type") || (isClaim ? "claim" : "entity")
  const status = fmField(fm, "status")

  const inserts = []
  if (isClaim && titles[id]) inserts.push(`title: "${titles[id]}"`)
  if (isClaim) {
    inserts.push(`tags: [claim, "status/${status || "unverified"}"]`)
  } else if (type === "hub") {
    inserts.push(`tags: [hub]`)
  } else {
    inserts.push(`tags: [entity, "type/${type}"]`)
  }

  const newTxt = "---\n" + inserts.join("\n") + txt.slice(3) // insert right after opening ---
  writeFileSync(path, newTxt)
  return "ok: " + id + " [" + inserts.join(" | ") + "]"
}

const results = []
// claims
for (const f of readdirSync(join(VAULT, "claims")).filter((f) => f.endsWith(".md"))) {
  results.push(enrich(join(VAULT, "claims", f), f.replace(/\.md$/, ""), true))
}
// entities + hubs (root), skip index/web
for (const f of readdirSync(VAULT).filter((f) => f.endsWith(".md"))) {
  results.push(enrich(join(VAULT, f), f.replace(/\.md$/, ""), false))
}
const ok = results.filter((r) => r.startsWith("ok")).length
const skip = results.filter((r) => r.startsWith("skip")).length
console.log(results.join("\n"))
console.log(`\n== ${ok} enriched, ${skip} skipped ==`)
