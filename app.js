(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var decisionInput = $("decision");
  var resultsSection = $("resultsSection");
  var resultsContainer = $("results");
  var resultCount = $("resultCount");
  var status = $("status");
  var memoryForm = $("memoryForm");
  var saveStatus = $("saveStatus");
  var libraryStatus = $("libraryStatus");
  var STORAGE_KEY = "nexus_v1_user_memories";

  function getSaved() {
    try {
      var value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value) ? value.filter(validRecord) : [];
    } catch (e) { return []; }
  }
  function allMemories() { return (window.NEXUS_MEMORIES || []).concat(getSaved()); }
  function validRecord(item) {
    return !!(item && typeof item === "object" && String(item.id || "").trim() &&
      String(item.system || "").trim() && String(item.decision || "").trim() &&
      String(item.sourceUrl || "").trim() && safeUrl(item.sourceUrl));
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c];
    });
  }
  function safeUrl(value) {
    try {
      var url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (e) { return ""; }
  }
  function field(title, value) {
    if (!value) return "";
    return '<div class="memory-field wide"><h4>' + esc(title.toUpperCase()) + '</h4><p>' + esc(value) + '</p></div>';
  }
  function renderMemory(memory, result, index) {
    var url = safeUrl(memory.sourceUrl);
    var state = memory.verified === true
      ? '<span class="source-state">SOURCE-LINKED · REVIEW REQUIRED</span>'
      : '<span class="source-state unverified">UNVERIFIED ENTRY</span>';
    var sourceLink = url
      ? '<a class="source-link" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">Open original source ↗</a>'
      : '<span class="source-meta">No valid source URL</span>';
    var coverage = result.matched.length + " of " + result.queryTermCount + " unique query terms";
    return '<article class="memory-card">' +
      '<div class="memory-top"><div><div class="memory-id">' + esc(memory.id) + state + '</div><h3>' + esc(memory.system) + '</h3></div>' +
      '<div class="match-label">RETRIEVAL RANK #' + (index + 1) + '</div></div>' +
      '<div class="match-basis"><strong>Why retrieved:</strong> text overlap on ' + esc(result.matched.join(", ")) +
      '.<br><strong>Matched fields:</strong> ' + esc(result.matchedFields.join(", ")) +
      '<br><strong>Query coverage:</strong> ' + esc(coverage) +
      (result.phraseHit ? '<br><strong>Additional signal:</strong> exact phrase overlap.' : '') + '</div>' +
      '<div class="memory-fields">' +
      field("Historical decision / condition", memory.decision) +
      field("Original assumption", memory.assumption) +
      field("Actual outcome", memory.outcome) +
      field("Root cause", memory.rootCause) +
      field("Engineering lesson", memory.lesson) +
      field("Reflection question", memory.question) +
      '</div><div class="card-bottom"><span class="source-meta">' + esc(memory.sourceTitle || memory.evidence || "Source title not supplied") +
      ' · ' + esc(memory.organization || "Organization not supplied") +
      (memory.publicationDate ? ' · ' + esc(memory.publicationDate) : '') + '</span>' + sourceLink + '</div>' +
      '<p class="disclaimer">Historical context only. Retrieval is deterministic text similarity, not engineering relevance validation, a risk assessment, or a prediction. Independently review the source and applicability.</p>' +
      '</article>';
  }
  function search() {
    var query = decisionInput.value.trim();
    if (!query) {
      status.textContent = "Enter a proposed decision before searching.";
      decisionInput.focus();
      return;
    }
    var corpus = allMemories();
    var ranked = window.NEXUS_ENGINE.searchMemories(query, corpus, 10);
    resultsContainer.innerHTML = "";
    resultsSection.hidden = false;
    resultCount.textContent = ranked.length + " record(s) retrieved";
    if (!ranked.length) {
      resultsContainer.innerHTML = '<article class="memory-card"><h3>No text overlap found</h3><p class="status">The current library returned no records with shared terms. This does not mean the proposed decision is safe or that no relevant historical case exists.</p></article>';
      status.textContent = "Search complete. No matching text was found in the current library.";
      return;
    }
    ranked.forEach(function (item, index) {
      resultsContainer.insertAdjacentHTML("beforeend", renderMemory(item.memory, item.result, index));
    });
    status.textContent = "Search complete. Results are ordered by text overlap. Review source status, matched fields, and applicability.";
  }
  function setForm(open) {
    memoryForm.hidden = !open;
    if (open) memoryForm.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function uniqueId(id, records) {
    return !records.some(function (item) { return String(item.id || "").toLowerCase() === id.toLowerCase(); });
  }
  function updateCounts() {
    var bundled = (window.NEXUS_MEMORIES || []).length;
    var saved = getSaved().length;
    $("bundledCount").textContent = bundled;
    $("savedCount").textContent = saved;
    $("totalCount").textContent = bundled + saved;
    libraryStatus.textContent = saved + " locally saved record(s). " + bundled + " bundled source-linked record(s).";
  }
  function saveRecord(record) {
    var saved = getSaved();
    if (!uniqueId(record.id, allMemories())) return "duplicate";
    saved.push(record);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); return "ok"; }
    catch (e) { return "storage"; }
  }
  function downloadJson(filename, data) {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function normalizeImported(item) {
    if (!validRecord(item)) return null;
    return {
      id: String(item.id).trim().slice(0, 40),
      system: String(item.system).trim().slice(0, 180),
      decision: String(item.decision || "").trim().slice(0, 1200),
      assumption: String(item.assumption || "").trim().slice(0, 1200),
      outcome: String(item.outcome || "").trim().slice(0, 1200),
      rootCause: String(item.rootCause || "").trim().slice(0, 1200),
      lesson: String(item.lesson || "").trim().slice(0, 1200),
      sourceTitle: String(item.sourceTitle || item.evidence || "").trim().slice(0, 240),
      organization: String(item.organization || "").trim().slice(0, 160),
      publicationDate: String(item.publicationDate || "").trim().slice(0, 20),
      sourceUrl: safeUrl(item.sourceUrl),
      evidence: String(item.evidence || item.sourceTitle || "").trim().slice(0, 240),
      tags: Array.isArray(item.tags) ? item.tags.map(String).slice(0, 40) : [],
      question: String(item.question || "").trim().slice(0, 400),
      verified: false
    };
  }

  $("searchButton").addEventListener("click", search);
  decisionInput.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") search();
  });
  $("clearButton").addEventListener("click", function () {
    decisionInput.value = "";
    resultsContainer.innerHTML = "";
    resultsSection.hidden = true;
    status.textContent = "Decision cleared.";
    decisionInput.focus();
  });
  $("toggleFormButton").addEventListener("click", function () { setForm(memoryForm.hidden); });
  $("cancelFormButton").addEventListener("click", function () { memoryForm.reset(); setForm(false); });
  memoryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(memoryForm);
    var record = {
      id: String(data.get("id") || "").trim(),
      system: String(data.get("system") || "").trim(),
      decision: String(data.get("decision") || "").trim(),
      assumption: String(data.get("assumption") || "").trim(),
      outcome: String(data.get("outcome") || "").trim(),
      rootCause: String(data.get("rootCause") || "").trim(),
      lesson: String(data.get("lesson") || "").trim(),
      sourceTitle: String(data.get("sourceTitle") || "").trim(),
      organization: String(data.get("organization") || "").trim(),
      publicationDate: String(data.get("publicationDate") || "").trim(),
      sourceUrl: String(data.get("sourceUrl") || "").trim(),
      evidence: String(data.get("sourceTitle") || "").trim(),
      tags: String(data.get("tags") || "").split(",").map(function (tag) { return tag.trim(); }).filter(Boolean),
      question: String(data.get("question") || "").trim(),
      verified: false
    };
    if (!safeUrl(record.sourceUrl)) { saveStatus.textContent = "Use a valid HTTP or HTTPS source URL."; return; }
    var outcome = saveRecord(record);
    if (outcome === "duplicate") { saveStatus.textContent = "That memory ID already exists. Choose a unique ID."; return; }
    if (outcome !== "ok") { saveStatus.textContent = "Browser storage failed. Export a backup if possible and check available storage."; return; }
    memoryForm.reset();
    saveStatus.textContent = "Saved in this browser as an UNVERIFIED entry. Export a backup to preserve it elsewhere.";
    updateCounts();
  });
  $("exportButton").addEventListener("click", function () {
    var saved = getSaved();
    if (!saved.length) { libraryStatus.textContent = "There are no user-saved memories to export."; return; }
    downloadJson("nexus-memory-backup.json", {
      schemaVersion: 1, product: "NEXUS", exportedAt: new Date().toISOString(), memories: saved
    });
    libraryStatus.textContent = "Backup export started for " + saved.length + " saved record(s).";
  });
  $("importInput").addEventListener("change", function (event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(reader.result);
        var incoming = Array.isArray(parsed) ? parsed : parsed.memories;
        if (!Array.isArray(incoming)) throw new Error("Backup must contain a memories array.");
        var saved = getSaved();
        var seen = allMemories().map(function (m) { return String(m.id).toLowerCase(); });
        var added = 0, skipped = 0;
        incoming.forEach(function (item) {
          var clean = normalizeImported(item);
          if (!clean || seen.indexOf(clean.id.toLowerCase()) !== -1) { skipped++; return; }
          clean.verified = false;
          saved.push(clean);
          seen.push(clean.id.toLowerCase());
          added++;
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
        updateCounts();
        libraryStatus.textContent = "Import complete: " + added + " added, " + skipped + " skipped. Imported records are unverified.";
      } catch (e) { libraryStatus.textContent = "Import failed: " + e.message; }
      event.target.value = "";
    };
    reader.onerror = function () { libraryStatus.textContent = "Could not read that backup file."; };
    reader.readAsText(file);
  });
  $("clearSavedButton").addEventListener("click", function () {
    var saved = getSaved();
    if (!saved.length) { libraryStatus.textContent = "No locally saved memories to clear."; return; }
    if (!window.confirm("Delete all user-saved memories from this browser? Export a backup first if needed.")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
      updateCounts();
      libraryStatus.textContent = "Locally saved memories cleared. Bundled records remain unchanged.";
    } catch (e) { libraryStatus.textContent = "Could not clear browser storage."; }
  });

  updateCounts();
}());