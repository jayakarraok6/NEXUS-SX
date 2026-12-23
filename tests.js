const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = { console };
context.globalThis = context;
vm.runInNewContext(fs.readFileSync(__dirname + "/engine.js", "utf8"), context);
const engine = context.NEXUS_ENGINE;
const memoriesContext = { window: {} };
vm.runInNewContext(fs.readFileSync(__dirname + "/memories.js", "utf8"), memoriesContext);
const corpus = memoriesContext.window.NEXUS_MEMORIES;

function topId(query) {
  const results = engine.searchMemories(query, corpus, 10);
  assert.ok(results.length > 0, "expected at least one result for: " + query);
  return results[0].memory.id;
}

assert.equal(corpus.length, 3, "bundled library count");
assert.equal(topId("spacecraft software interface unit conversion metric English units"), "NASA-MCO-1999");
assert.equal(topId("cold temperature O-ring seal solid rocket motor launch qualification"), "NASA-STS51L-1986");
assert.equal(topId("external tank foam impact thermal protection wing recurring anomaly"), "NASA-STS107-2003");
assert.equal(engine.searchMemories("cryogenic turbine cavitation impeller", corpus, 10).length, 0);
assert.equal(engine.searchMemories("   ", corpus, 10).length, 0);

const sample = engine.searchMemories("software units interface", corpus, 10)[0].result;
assert.ok(sample.matched.length > 0);
assert.ok(sample.queryCoverage > 0 && sample.queryCoverage <= 1);
assert.ok(Array.isArray(sample.matchedFields));
console.log("NEXUS retrieval tests passed: 7 assertions across 4 retrieval scenarios.");