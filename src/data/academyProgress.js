import { sc300Questions } from "./sc300Questions.js";

export const PROGRESS_KEY = "secrole-academy-sc300-progress-v1";

// Treat saved browser data as untrusted and discard unknown question IDs.
export function parseProgress(raw) {
  try {
    const candidate = JSON.parse(raw || "{}");
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) return {};
    return Object.fromEntries(sc300Questions.filter(q => typeof candidate[q.id] === "boolean")
      .map(q => [q.id, candidate[q.id]]));
  } catch {
    return {};
  }
}

export function progressSummary(progress, questions = sc300Questions) {
  const answered = questions.filter(q => typeof progress[q.id] === "boolean");
  const correct = answered.filter(q => progress[q.id]).length;
  return { attempted: answered.length, correct, total: questions.length };
}

export function questionsFor(domain, progress, missedOnly = false, unattemptedOnly = false) {
  return sc300Questions.filter(q => (domain === "all" || q.domain === domain)
    && (!missedOnly || progress[q.id] === false)
    && (!unattemptedOnly || typeof progress[q.id] !== "boolean"));
}

// Fisher-Yates on a copy so the published bank remains immutable.
export function shuffled(items, random = Math.random) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
