# NEXUS-SX

**Engineering Memory Intelligence System**

> Engineering memory that survives time.

NEXUS helps engineers recover documented historical context before making new engineering decisions. It searches a small bundled library of source-linked aerospace investigation summaries and user-saved local memories, then explains the text matches and displays source provenance.

## Run locally

1. Download this repository using **Code → Download ZIP**.
2. Extract the ZIP.
3. Open `index.html` in a current browser (Chrome, Edge, or Firefox).
4. Enter a proposed engineering decision and select **Search engineering memory**.

No server, API key, account, paid hosting, Node, or Python is required to run the application. An internet connection is only needed to open the linked original reports and load the optional web fonts.

## Included files

- `index.html`: application structure and engineering-memory network visual.
- `style.css`: responsive ivory, graphite, and amber interface.
- `memories.js`: three source-linked aerospace investigation summaries.
- `engine.js`: deterministic, field-weighted lexical retrieval engine.
- `app.js`: search UI, browser-local storage, memory entry, import, and export.
- `tests.js`: automated retrieval smoke tests (Node.js required only to run tests).

## What the V1 prototype does

- Accepts a proposed engineering decision.
- Searches bundled and locally saved memory records.
- Ranks records using deterministic, field-weighted lexical retrieval with inverse-document-frequency weighting.
- Explains matched terms, matched fields, and query-term coverage.
- Displays historical decisions/conditions, assumptions, outcomes, root causes, lessons, reflection questions, and source links.
- Saves user-created records in the current browser profile.
- Imports and exports JSON backups.

## Bundled source records

1. **NASA-MCO-1999** — Mars Climate Orbiter Mishap Investigation Board: Phase I Report. [Original report](https://discovery.larc.nasa.gov/PDF_FILES/MCO_report_2.pdf)
2. **NASA-STS51L-1986** — Report of the Presidential Commission on the Space Shuttle Challenger Accident. [Commission report](https://www.nasa.gov/history/rogersrep/)
3. **NASA-STS107-2003** — Columbia Accident Investigation Board Report, Volume I. [Original report](https://ntrs.nasa.gov/archive/nasa/casi.ntrs.nasa.gov/20030066167.pdf)

The bundled summaries are paraphrases prepared against the cited report materials. The interface labels them **SOURCE-LINKED · REVIEW REQUIRED**. A supplied source does not mean that a summary has been independently approved by a qualified aerospace engineer or engineering authority. User-added and imported records are always marked **UNVERIFIED**.

## Retrieval method and limits

Retrieval is token-based, field-weighted text overlap. Engineering system, decision, root cause, lesson, assumptions, and tags have different weights. Query coverage is the share of unique query terms found in a record. It is not a probability, confidence score, engineering relevance score, or risk score.

NEXUS V1 does not use an LLM, semantic embeddings, a live web crawler, live web indexing, PDF extraction, design recommendations, predictions, or automatic approvals. The source links open the original reports; NEXUS does not fetch new reports automatically.

Lexical retrieval can miss relevant cases expressed with different vocabulary and can retrieve records that share words but are technically unrelated. The included test suite is a small smoke test, not a large-scale retrieval benchmark.

## Data storage and privacy

User-added records are stored in `localStorage` in the current browser profile. Data is not uploaded or synchronized by this local prototype. Clearing browser data may erase saved records. Export backups regularly and keep them somewhere safe.

Do not enter confidential, proprietary, export-controlled, classified, or otherwise restricted engineering information.

## Important safety limitation

This is a single-user local prototype, not a production engineering system. It has no authentication, roles, server, shared library, audit history, access control, or managed backups. It has not undergone a browser/device compatibility matrix, penetration test, or qualified aerospace engineering review.

Do not use NEXUS output as an operational engineering authority, safety assurance, or automatic design approval. Engineers must inspect original evidence, assess applicability and changed conditions, and make the final decision.

## Run the retrieval tests

A Node.js runtime is needed only for testing. From the project folder:

```bash
node tests.js
```

Expected output:

```
NEXUS retrieval tests passed: 7 assertions across 4 retrieval scenarios.
```

## Engineering principle

Historical decisions are evidence, not rules. A previous failure does not prove a new design will fail. NEXUS surfaces documented context; the engineer checks the original evidence, evaluates changed conditions, and makes the final decision.

## Status

**V1 local prototype uploaded.** Automated retrieval smoke tests are included. Browser compatibility, security, and qualified engineering review remain outstanding. This is not a production enterprise release.
