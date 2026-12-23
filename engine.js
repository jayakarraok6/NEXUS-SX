(function (root) {
  "use strict";
  var STOP = new Set(("the and for with from into after before that this are was were has have its their they them then than what when where which while would could should about your you our their there these those have been being using used use system systems team teams report reports case cases decision decisions engineering engineer proposed considering were will can may might should could").split(" "));

  function normalize(value) {
    return String(value || "").toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ").replace(/-/g, " ")
      .replace(/\s+/g, " ").trim();
  }
  function tokens(value) {
    return normalize(value).split(" ").filter(function (word) {
      return word.length >= 3 && !STOP.has(word);
    }).map(function (word) {
      if (word.length > 4 && word.slice(-3) === "ies") return word.slice(0, -3) + "y";
      if (word.length > 4 && word.slice(-2) === "es") return word.slice(0, -2);
      if (word.length > 3 && word.slice(-1) === "s") return word.slice(0, -1);
      return word;
    });
  }
  function fields(memory) {
    return [
      ["Engineering system", memory.system || "", 2.4],
      ["Historical decision / condition", memory.decision || "", 2.2],
      ["Original assumption", memory.assumption || "", 1.6],
      ["Actual outcome", memory.outcome || "", 1.5],
      ["Root cause", memory.rootCause || "", 1.9],
      ["Engineering lesson", memory.lesson || "", 1.8],
      ["Tags", (memory.tags || []).join(" "), 2.1]
    ];
  }
  function scoreMemory(query, memory, corpus) {
    var queryTerms = Array.from(new Set(tokens(query)));
    if (!queryTerms.length || !corpus.length) return null;
    var docFields = fields(memory);
    var docTokens = docFields.map(function (f) { return tokens(f[1]); });
    var totalDocLength = docTokens.reduce(function (n, arr) { return n + arr.length; }, 0);
    var averageLength = corpus.reduce(function (sum, item) {
      return sum + fields(item).reduce(function (n, f) { return n + tokens(f[1]).length; }, 0);
    }, 0) / corpus.length;
    var matched = [], matchedFields = [], score = 0;
    queryTerms.forEach(function (term) {
      var weightedTf = 0, hits = [];
      docFields.forEach(function (f, index) {
        var count = docTokens[index].filter(function (t) { return t === term; }).length;
        if (count) {
          weightedTf += count * f[2];
          if (hits.indexOf(f[0]) === -1) hits.push(f[0]);
        }
      });
      if (!weightedTf) return;
      matched.push(term);
      hits.forEach(function (name) {
        if (matchedFields.indexOf(name) === -1) matchedFields.push(name);
      });
      var df = corpus.filter(function (item) {
        return fields(item).some(function (f) { return tokens(f[1]).indexOf(term) !== -1; });
      }).length;
      var idf = Math.log(1 + (corpus.length - df + 0.5) / (df + 0.5));
      var lengthNorm = 0.65 + 0.35 * (totalDocLength / Math.max(averageLength, 1));
      score += idf * (weightedTf * 2.2) / (weightedTf + 1.2 * lengthNorm);
    });
    if (!matched.length) return null;
    var normalizedQuery = normalize(query);
    var allText = normalize(docFields.map(function (f) { return f[1]; }).join(" "));
    var phraseHit = normalizedQuery.length > 8 && allText.indexOf(normalizedQuery) !== -1;
    if (phraseHit) score += 1.25;
    return {
      score: score,
      matched: matched,
      matchedFields: matchedFields,
      phraseHit: phraseHit,
      queryTermCount: queryTerms.length,
      queryCoverage: matched.length / queryTerms.length
    };
  }
  function searchMemories(query, corpus, limit) {
    return corpus.map(function (memory) {
      return { memory: memory, result: scoreMemory(query, memory, corpus) };
    }).filter(function (item) { return item.result !== null; })
      .sort(function (a, b) {
        if (b.result.score !== a.result.score) return b.result.score - a.result.score;
        return String(a.memory.id).localeCompare(String(b.memory.id));
      }).slice(0, limit || 10);
  }
  root.NEXUS_ENGINE = {
    normalize: normalize,
    tokens: tokens,
    fields: fields,
    scoreMemory: scoreMemory,
    searchMemories: searchMemories
  };
}(typeof window !== "undefined" ? window : globalThis));