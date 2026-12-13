"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const base = path.join(__dirname, "../dist");
function readAsset(file, binding) {
  return vm.runInNewContext(fs.readFileSync(path.join(base, file), "utf8") + "\n" + binding, {}, {timeout: 1000});
}
const bank = readAsset("exam-bank.js", "BANK_EXAMS");
const original = readAsset("explanations.js", "BANK_EXPLANATIONS");
const materials = [
  ["published", original],
  ...process.argv.slice(2).map(file => [file, JSON.parse(fs.readFileSync(file, "utf8"))]),
];
const items = new Map(bank.questions.map(q => [q.id, q]));
const seen = new Set(), phrases = new Map();
for (const [file, map] of materials) {
  for (const [id, item] of Object.entries(map)) {
    if (!items.has(id)) throw new Error(file + " unknown question " + id);
    if (seen.has(id)) throw new Error(file + " repeated question " + id);
    if (typeof item?.text !== "string" || item.text.trim().length < 25) throw new Error(file + " incomplete explanation " + id);
    if (typeof item.sourceLabel !== "string" || item.sourceLabel.trim().length === 0 || new URL(item.source).protocol !== "https:") {
      throw new Error(file + " missing source " + id);
    }
    const normalized = item.text.normalize("NFKC").replace(/\s|[。！？、，；：「」]/g, "");
    if (phrases.has(normalized)) throw new Error(file + " repeated explanation " + id + " and " + phrases.get(normalized));
    phrases.set(normalized, id);
    seen.add(id);
  }
}
const summarize = (groups, key) => {
  const rows = new Map();
  for (const q of groups) {
    const label = key(q);
    if (!rows.has(label)) rows.set(label, {total: 0, explained: 0, firstOpen: null});
    const row = rows.get(label);
    row.total++;
    if (seen.has(q.id)) row.explained++;
    else row.firstOpen ??= q.id;
  }
  return Object.fromEntries([...rows].map(([id, r]) => [id, {...r, missing: r.total - r.explained}]));
};
console.log(JSON.stringify({
  total: bank.questions.length,
  explained: seen.size,
  missing: bank.questions.length - seen.size,
  notYetExplainedWithLegacyNotices: bank.questions
    .filter(q => !seen.has(q.id) && (q.notice || q.warnings?.length))
    .map(q => q.id),
  noUniqueAnswer: bank.questions
    .filter(q => q.acceptedAnswers?.length === q.options.length)
    .map(q => ({id: q.id, sourceId: q.sourceId, disposition: "any submitted option is accepted"})),
  bySubject: summarize(bank.questions, q => q.chapter),
  byPaper: summarize(bank.questions, q => q.sourceId),
  byTopic: summarize(bank.questions, q => q.topicId),
}, null, 2));
