/* notice-the-map — FOIA request data
 * Drives the FOIA-generator tool. Pure data, no dependencies.
 * Assembly order (in foia.html): requester block + To-agency + subject
 *   + records + search_scope(if) + burden_carveout + fee_waiver(if)
 *   + expedited(if) + segregability + format + closing.
 * The HUMAN reviews and submits via FOIA.gov.
 * Placeholders: {{NAME}} {{ADDRESS}} {{EMAIL}} {{DATE}} {{AGENCY}} {{DOMAIN}}
 */
const FOIA = {
  meta: {
    statute: "Freedom of Information Act, 5 U.S.C. § 552",
    portal: "https://www.foia.gov",
    principle: "Narrow, specific, agency-targeted requests beat broad 'all NDS records' filings. NDS itself sits in the EOP and may refuse on agency-status grounds — the records of its reach live in the normal FOIA agencies it built for. Generate and review; submit it yourself.",
    do_not: "This tool generates a letter. It does not submit on your behalf and collects no data. Avoid filing identical mass copies — agencies deprioritize duplicates; pick a target and scope that fits you."
  },

  /* Reusable paragraphs the tool appends to every request. */
  boilerplate: {
    burden_carveout:
      "To minimize processing burden, I am not requesting classified information, sensitive security or " +
      "law-enforcement methodologies, or personal private information unrelated to official government business. " +
      "This request seeks records of official government activity only.",
    fee_waiver:
      "Fee waiver: I request a waiver of all fees under 5 U.S.C. § 552(a)(4)(A)(iii). " +
      "Disclosure is in the public interest because it is likely to contribute significantly to public " +
      "understanding of the operations and activities of government — specifically, how federal digital " +
      "infrastructure is being built, authorized, and used — and is not in my commercial interest. " +
      "If a fee waiver is denied, please notify me before incurring any costs over $25.",
    expedited:
      "Expedited processing: I request expedited processing under 5 U.S.C. § 552(a)(6)(E). There is an " +
      "urgency to inform the public concerning actual or alleged federal government activity that is the " +
      "subject of widespread and ongoing media attention.",
    segregability:
      "If any portion of a responsive record is withheld, please cite the specific FOIA exemption claimed " +
      "and release all reasonably segregable non-exempt portions, as required by 5 U.S.C. § 552(b).",
    format:
      "Please provide responsive records in electronic format (searchable PDF or native file) delivered by email where possible.",
    closing:
      "Please confirm receipt and provide a tracking number. I am happy to clarify or reasonably narrow this " +
      "request if that would speed processing.\n\nSincerely,\n{{NAME}}\n{{EMAIL}}"
  },

  /* Submit through FOIA.gov (select the agency there). FOIA.gov carries each agency's current contact. */
  agencies: [
    { id: "usadf",    name: "U.S. African Development Foundation", note: "Small independent agency — fully FOIA-able; cleanest target for the @ndstudio.gov security-contact anomaly." },
    { id: "state",    name: "U.S. Department of State", note: "Normally issues passports; does not appear to claim passports.gov." },
    { id: "eac",      name: "U.S. Election Assistance Commission", note: "Owns vote.gov." },
    { id: "doe",      name: "U.S. Department of Energy", note: "Owns genesis.energy.gov." },
    { id: "opm",      name: "U.S. Office of Personnel Management", note: "retire.opm.gov was NDS-built." },
    { id: "gsa",      name: "U.S. General Services Administration", note: "Runs Login.gov; Greg Hogan detail." },
    { id: "treasury", name: "U.S. Department of the Treasury", note: "trumpaccounts.gov; PostHog in bundle." },
    { id: "oge",      name: "U.S. Office of Government Ethics", note: "Holds OGE Form 278e financial disclosures + ethics waivers." },
    { id: "nara",     name: "National Archives and Records Administration", note: "Holds records schedules; tests Presidential-vs-federal records question." },
    { id: "ostp",     name: "White House Office of Science and Technology Policy", note: "An EOP component that IS subject to FOIA; route for EOP-side procurement." },
    { id: "omb",      name: "Office of Management and Budget", note: "EOP component subject to FOIA; PIA/SORN oversight." },
    { id: "nds",      name: "National Design Studio (EOP)", note: "CONTESTED: may refuse on agency-status grounds. File to force the question." }
  ],

  templates: [
    {
      id: "iaa-authorization",
      title: "Interagency authorization & communications (workhorse)",
      targets: ["state", "eac", "doe", "opm", "gsa", "treasury", "usadf"],
      subject: "Re: FOIA Request — agreements and communications with the National Design Studio re {{DOMAIN}}",
      records:
        "I request copies of the following records held by the {{AGENCY}}, created January 1, 2025 to the present:\n" +
        "1. All memoranda of understanding (MOUs), interagency agreements (IAAs), inter-entity service " +
        "agreements, and data-sharing or data-use agreements between the {{AGENCY}} and the National Design " +
        "Studio (NDS), or the Executive Office of the President acting through NDS, concerning {{DOMAIN}} — " +
        "including but not limited to signed agreements, drafts, amendments, and statements of work.\n" +
        "2. All communications — including emails, letters, memoranda, and meeting or call notes — between any " +
        "{{AGENCY}} official and any individual using an @ndstudio.gov email address, concerning {{DOMAIN}} or " +
        "NDS work on {{AGENCY}} systems.\n" +
        "3. Any document authorizing — or declining to authorize — NDS or the EOP to build, host, operate, or " +
        "register {{DOMAIN}} or any related subdomain on the {{AGENCY}}'s behalf.",
      search_scope:
        "To ensure an adequate search, please include records maintained by the Office of the General Counsel, " +
        "the Office of the Chief Information Officer (which administers the agency's web and .gov domain assets), " +
        "the records-management office, and any office responsible for interagency agreements."
    },
    {
      id: "usadf-security-contact",
      title: "The @ndstudio.gov security-contact anomaly (USADF)",
      targets: ["usadf"],
      subject: "Re: FOIA Request — designation of an @ndstudio.gov CISA security contact for usadf.gov",
      records:
        "I request copies of the following records held by the U.S. African Development Foundation, " +
        "created January 1, 2025 to the present:\n" +
        "1. All records identifying or authorizing 'akash@ndstudio.gov' (or any @ndstudio.gov address) as the " +
        "registered security or technical point of contact for the usadf.gov domain in the CISA dotgov registry " +
        "— including the dotgov registration form, change requests, and approvals.\n" +
        "2. Any MOU, interagency agreement, or written authorization permitting the National Design Studio or " +
        "EOP personnel to manage, administer, or hold credentials for usadf.gov.\n" +
        "3. All communications (emails, letters, memoranda) between USADF officials and any @ndstudio.gov " +
        "address regarding the usadf.gov domain.",
      search_scope:
        "To ensure an adequate search, please include records maintained by the Office of the General Counsel, " +
        "the official(s) responsible for IT and website administration, and whoever manages the agency's dotgov " +
        "domain registration and CISA points of contact."
    },
    {
      id: "pia-sorn",
      title: "Privacy Impact Assessments & System of Records Notices",
      targets: ["omb", "ostp", "treasury", "doe"],
      subject: "Re: FOIA Request — PIAs and SORNs for {{DOMAIN}}",
      records:
        "I request copies of the following records, created January 1, 2025 to the present:\n" +
        "1. Any Privacy Impact Assessment (PIA) prepared under the E-Government Act of 2002 for {{DOMAIN}}, " +
        "including drafts and approval records.\n" +
        "2. Any System of Records Notice (SORN) under the Privacy Act of 1974 covering personal data collected " +
        "via {{DOMAIN}}.\n" +
        "3. Records describing any web-analytics, behavioral-tracking, or session-recording software deployed " +
        "on {{DOMAIN}} (including but not limited to PostHog and any in-house 'AutoMonitor' script), and any " +
        "privacy review of that software.\n" +
        "If no responsive PIA or SORN exists, I request written confirmation of that fact.",
      search_scope:
        "To ensure an adequate search, please include records maintained by the Senior Agency Official for " +
        "Privacy (agency privacy office) and the Office of the Chief Information Officer."
    },
    {
      id: "posthog-procurement",
      title: "PostHog / analytics procurement & FedRAMP",
      targets: ["ostp", "omb", "treasury", "doe"],
      subject: "Re: FOIA Request — procurement and authorization of PostHog and related analytics",
      records:
        "I request copies of the following records, created January 1, 2025 to the present:\n" +
        "1. Any contract, purchase order, statement of work, interagency agreement, purchase-card or " +
        "micro-purchase record, or invoice naming 'PostHog' or referencing the analytics deployed on federal " +
        ".gov sites.\n" +
        "2. Any FedRAMP authorization (ATO) or security-authorization record for PostHog or the analytics in use.\n" +
        "3. Any data-processing or data-sharing agreement governing data collected by such analytics on .gov sites.\n" +
        "If no responsive contract or FedRAMP authorization exists, I request written confirmation of that fact.",
      search_scope:
        "To ensure an adequate search, please include records maintained by the acquisition/procurement office, " +
        "the Office of the Chief Information Officer, and the office holding purchase-card and micro-purchase logs."
    },
    {
      id: "gebbia-oge",
      title: "Joe Gebbia financial disclosure & ethics waiver",
      targets: ["oge"],
      subject: "Re: FOIA Request — OGE Form 278e and ethics records for Joseph Gebbia",
      records:
        "I request copies of the following records concerning Joseph Gebbia in his federal service " +
        "(including as Chief Design Officer / National Design Studio):\n" +
        "1. All Public Financial Disclosure Reports (OGE Form 278e) filed by Joseph Gebbia, for all years on file.\n" +
        "2. Any certificate of divestiture, recusal or screening agreement, or conflict-of-interest ethics waiver " +
        "(including under 18 U.S.C. § 208) granted to or executed by Joseph Gebbia.\n" +
        "3. Any documentation of his appointment status (e.g., Special Government Employee designation)."
    },
    {
      id: "nara-records-schedule",
      title: "Records schedule — federal vs. Presidential records",
      targets: ["nara"],
      subject: "Re: FOIA Request — records schedule submitted for the National Design Studio",
      records:
        "I request copies of the following records held by the National Archives and Records Administration:\n" +
        "1. Any records schedule, records-disposition request, or related correspondence submitted to NARA by " +
        "or on behalf of the National Design Studio or the Executive Office of the President concerning NDS records.\n" +
        "2. Any determination or guidance regarding whether NDS records are 'federal records' (subject to FOIA) " +
        "or 'Presidential records' under the Presidential Records Act.",
      search_scope:
        "To ensure an adequate search, please include records maintained by the office responsible for records " +
        "appraisal and scheduling (Records Management Services)."
    },
    {
      id: "nds-direct",
      title: "Direct request to NDS (contested path)",
      targets: ["nds"],
      subject: "Re: FOIA Request — National Design Studio authorities, agreements, and analytics",
      records:
        "To the extent the National Design Studio is subject to the FOIA as an entity exercising substantial " +
        "independent authority, I request copies of the following records, created January 1, 2025 to the present:\n" +
        "1. The document(s) establishing NDS's authorities, its organization chart, and personnel roster.\n" +
        "2. All interagency agreements between NDS and any federal agency, and a list of all .gov domains NDS " +
        "controls or administers.\n" +
        "3. Records describing analytics or behavioral-tracking software deployed on NDS-built sites and any " +
        "contracts or authorizations for it.\n" +
        "If you contend NDS is not subject to the FOIA, please state the legal basis for that position in writing.",
      search_scope:
        "To ensure an adequate search, please include records maintained by the office of the NDS administrator " +
        "or director, its general counsel or ethics function, and any records-management function."
    }
  ]
};
