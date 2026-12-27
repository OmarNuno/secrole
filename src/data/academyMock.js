import { sc300Questions } from "./sc300Questions.js";
import { sc300 } from "./academy.js";
import { progressSummary, shuffled } from "./academyProgress.js";

export const MOCK_KEY = "secrole-academy-sc300-mock-v1";
// Representative allocations within the published skills-at-a-glance ranges.
// These are SecRole practice formats, not Microsoft exam duration or scoring.
export const mockFormats = [
  { id: "short", label: "Quick mock", count: 20, minutes: 30, counts: [4, 6, 5, 5] },
  { id: "full", label: "Extended mock", count: 40, minutes: 60, counts: [9, 11, 10, 10] },
];

export function createMock(formatId, random = Math.random) {
  const format = mockFormats.find(f => f.id === formatId);
  if (!format) throw new Error("Unknown mock format");
  return shuffled(sc300.domains.flatMap((d, i) => {
    const pool = sc300Questions.filter(q => q.domain === d.id);
    if (pool.length < format.counts[i]) throw new Error("Insufficient questions: " + d.id);
    return shuffled(pool, random).slice(0, format.counts[i])
      .map(q => ({ ...q, order: shuffled(q.choices.map((_, j) => j), random) }));
  }), random);
}

export function remainingSeconds(deadline, now) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function gradeMock(questions, answers) {
  const rows = sc300.domains.map(d => {
    const pool = questions.filter(q => q.domain === d.id);
    const answered = pool.filter(q => Number.isInteger(answers[q.id]) && answers[q.id] >= 0 && answers[q.id] < q.choices.length);
    return { id: d.id, total: pool.length, answered: answered.length, correct: answered.filter(q => answers[q.id] === q.correctIndex).length };
  });
  return { total: questions.length, answered: rows.reduce((a,r) => a+r.answered, 0), correct: rows.reduce((a,r) => a+r.correct, 0), domains: rows };
}

export function parseMockHistory(raw) {
  try {
    const entries = JSON.parse(raw || "[]");
    if (!Array.isArray(entries)) return [];
    return entries.filter(e => {
      if (!e || typeof e !== "object" || !Number.isFinite(Date.parse(e.date)) || typeof e.expired !== "boolean") return false;
      const f = mockFormats.find(f => f.id === e.format);
      if (!f || e.total !== f.count || !Array.isArray(e.domains) || e.domains.length !== sc300.domains.length) return false;
      const valid = sc300.domains.every((d,i) => {
        const r = e.domains[i];
        return r && r.id === d.id && r.total === f.counts[i] && Number.isInteger(r.answered) &&
          Number.isInteger(r.correct) && r.correct >= 0 && r.correct <= r.answered && r.answered <= r.total;
      });
      return valid && e.answered === e.domains.reduce((a,r) => a+r.answered,0) && e.correct === e.domains.reduce((a,r) => a+r.correct,0);
    }).slice(0, 10);
  } catch { return []; }
}

export function studyRecommendations(progress, latest) {
  return sc300.domains.map(d => {
    const p = progressSummary(progress, sc300Questions.filter(q => q.domain === d.id));
    const m = latest?.domains.find(r => r.id === d.id);
    const missed = p.attempted - p.correct;
    return { id: d.id, title: d.title, ...p, missed, mock: m || null,
      priority: m && m.correct < m.total ? 0 : missed ? 1 : p.attempted < p.total ? 2 : 3 };
  }).sort((a,b) => a.priority - b.priority ||
    (b.mock ? (b.mock.total-b.mock.correct)/b.mock.total : 0) - (a.mock ? (a.mock.total-a.mock.correct)/a.mock.total : 0) ||
    b.missed-a.missed || a.attempted-b.attempted);
}
