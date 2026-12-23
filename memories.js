/*
 NEXUS V1 — compact source-linked starter library.
 These records are summaries of cited investigation materials, not full source documents.
 "verified: true" means a primary source link is supplied and the summary was prepared
 against the cited report. It does NOT mean expert validation or operational approval.
*/
window.NEXUS_MEMORIES = [
  {
    id: "NASA-MCO-1999",
    system: "Mars Climate Orbiter — navigation and ground-software interfaces",
    decision: "The ground-software file SM_FORCES encoded thruster performance data in English units, while the downstream Angular Momentum Desaturation data interface required metric units. The navigation team assumed the transferred data followed the documented metric-unit requirement.",
    assumption: "The receiving trajectory model could treat the transferred data as metric because the interface documentation specified metric units.",
    outcome: "The unit mismatch introduced trajectory-estimation errors during cruise. The investigation reported that the insertion trajectory was approximately 170 kilometres lower than planned, and the spacecraft was lost during Mars arrival.",
    rootCause: "The Mishap Investigation Board identified failure to use metric units in the coding of the ground-software file Small Forces as the root cause.",
    lesson: "Verify units at every software and organizational interface, not only within individual components. The report also identified gaps in ground-software verification and validation, communication, and systems engineering across development and operations.",
    evidence: "Mars Climate Orbiter Mishap Investigation Board, Phase I Report, 10 November 1999, Executive Summary.",
    sourceTitle: "Mars Climate Orbiter Mishap Investigation Board: Phase I Report",
    organization: "NASA",
    publicationDate: "1999-11-10",
    sourceUrl: "https://discovery.larc.nasa.gov/PDF_FILES/MCO_report_2.pdf",
    question: "Have units, data definitions, and interface assumptions been independently checked end-to-end across every producer and consumer?",
    tags: ["spacecraft", "navigation", "software", "interface", "units", "metric", "english units", "verification", "validation"],
    verified: true
  },
  {
    id: "NASA-STS51L-1986",
    system: "Space Shuttle Challenger — solid rocket motor field-joint seals",
    decision: "Before the STS-51L launch, Thiokol engineers raised concerns about low temperature and O-ring seal response. The Commission's report records an initial engineering recommendation not to launch below the prior O-ring temperature experience base of 53°F, followed by a management reassessment and a final recommendation to launch.",
    assumption: "The launch decision relied on interpretations of prior flight experience, test evidence, and the expectation that the joint's secondary seal would remain capable if the primary seal did not function as intended. The Commission documented disagreement and uncertainty in how the available evidence supported that expectation.",
    outcome: "The Presidential Commission concluded that the loss was caused by failure of the joint between the lower segments of the right Solid Rocket Motor, specifically destruction of the seals intended to prevent hot gas leakage.",
    rootCause: "The Commission identified failure of the right Solid Rocket Motor field-joint seals as the direct cause. This record does not reduce the wider organizational findings to a single root cause.",
    lesson: "Treat operating outside the demonstrated experience base as an evidence gap requiring explicit resolution. Preserve dissenting technical concerns and make assumptions, uncertainty, and the basis for readiness decisions visible in the decision record.",
    evidence: "Report of the Presidential Commission on the Space Shuttle Challenger Accident, 6 June 1986, Volume I.",
    sourceTitle: "Report of the Presidential Commission on the Space Shuttle Challenger Accident",
    organization: "Presidential Commission; hosted by NASA History Office",
    publicationDate: "1986-06-06",
    sourceUrl: "https://www.nasa.gov/history/rogersrep/",
    question: "Which operating conditions exceed the tested or demonstrated experience base, and how are unresolved engineering objections recorded and escalated?",
    tags: ["space shuttle", "solid rocket motor", "field joint", "o-ring", "seal", "temperature", "qualification", "test evidence", "engineering dissent"],
    verified: true
  },
  {
    id: "NASA-STS107-2003",
    system: "Space Shuttle Columbia — thermal protection and program engineering oversight",
    decision: "During the STS-107 mission, insulating foam separated from the external tank and struck the left wing's thermal protection system. The investigation examined both the physical damage and the program's treatment of recurring foam loss and related risk information.",
    assumption: "The investigation found that recurring foam-shedding events had been treated within the program in ways that did not adequately reflect the hazard they posed. This summary describes the Board's findings, not a claim that one individual made a single explicit design approval.",
    outcome: "The Columbia Accident Investigation Board concluded that damage to the left-wing thermal protection system led to the vehicle's loss during re-entry. It also found that management practices and program culture were significant contributing causes.",
    rootCause: "The physical initiating damage was a breach in the left-wing thermal protection system following an insulating-foam impact. The Board also identified organizational causes rooted in program history, resource constraints, schedule pressures, and safety-management practices.",
    lesson: "Do not allow recurring anomalies to become accepted merely through repetition. Preserve anomaly history, assess cumulative evidence, and ensure independent technical authority and safety oversight can challenge program assumptions.",
    evidence: "Columbia Accident Investigation Board Report, Volume I, August 2003.",
    sourceTitle: "Columbia Accident Investigation Board Report, Volume I",
    organization: "Columbia Accident Investigation Board / NASA Technical Reports Server",
    publicationDate: "2003-08-01",
    sourceUrl: "https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20030066167.pdf",
    question: "Have repeated anomalies been reassessed using their cumulative evidence, and can independent technical authority challenge the current risk classification?",
    tags: ["space shuttle", "thermal protection system", "foam", "anomaly", "risk", "safety oversight", "technical authority", "program management"],
    verified: true
  }
];