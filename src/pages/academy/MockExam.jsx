import { useCallback, useEffect, useRef, useState } from "react";
import { academyPages, academySchema } from "../../data/academy.js";
import { PROGRESS_KEY, parseProgress } from "../../data/academyProgress.js";
import { MOCK_KEY, mockFormats, createMock, remainingSeconds, gradeMock, parseMockHistory, studyRecommendations } from "../../data/academyMock.js";
import PageMeta from "../../components/PageMeta";
import { MockContent } from "./mockContent.js";
import "./Academy.css";

function readLocal() {
  try { return { history: parseMockHistory(localStorage.getItem(MOCK_KEY)), progress: parseProgress(localStorage.getItem(PROGRESS_KEY)), available: true }; }
  catch { return { history: [], progress: {}, available: false }; }
}

export default function MockExam() {
  const [saved, setSaved] = useState(readLocal);
  const [formatId, setFormatId] = useState("short");
  const [attempt, setAttempt] = useState(null);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [index, setIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [reset, setReset] = useState(false);
  const [onlyMissed, setOnlyMissed] = useState(true);
  const finishedRef = useRef(false);
  const headingRef = useRef(null);
  const format = mockFormats.find(f => f.id === formatId);
  const latest = saved.history[0];
  const question = attempt?.questions[index];
  const active = attempt && !result;
  const recommendations = studyRecommendations(saved.progress, latest);

  function save(history) {
    let available = true;
    try { localStorage.setItem(MOCK_KEY, JSON.stringify(history)); }
    catch { available = false; }
    setSaved(s => ({ ...s, history, available }));
  }

  function start() {
    const questions = createMock(formatId);
    setAttempt({ questions, deadline: Date.now() + format.minutes * 60000, format: formatId });
    setAnswers({}); setMarked({}); setIndex(0); setSeconds(format.minutes * 60);
    setResult(null); setConfirm(false); setOnlyMissed(true); setReset(false); finishedRef.current = false;
  }

  const finish = useCallback((expired = false) => {
    if (!attempt || finishedRef.current) return;
    finishedRef.current = true;
    const scored = gradeMock(attempt.questions, answers);
    const summary = { ...scored, date: new Date().toISOString(), format: attempt.format, expired: expired || Date.now() >= attempt.deadline };
    const history = [summary, ...saved.history].slice(0, 10);
    let available = true;
    try { localStorage.setItem(MOCK_KEY, JSON.stringify(history)); }
    catch { available = false; }
    setSaved(s => ({ ...s, history, available }));
    setResult(summary); setConfirm(false);
  }, [attempt, answers, saved.history]);

  useEffect(() => {
    if (!active) return;
    const tick = () => {
      const left = remainingSeconds(attempt.deadline, Date.now());
      setSeconds(left);
      if (!left) finish(true);
    };
    const timer = setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", tick); };
  }, [active, attempt, finish]);

  useEffect(() => { if (question || result) headingRef.current?.focus(); }, [question, result]);

  function answer(i) {
    if (finishedRef.current) return;
    if (Date.now() >= attempt.deadline) { finish(true); return; }
    setAnswers(a => ({ ...a, [question.id]: i }));
  }

  const dashboard = (
    <section className="academy-panel">
      <h2>Study readiness dashboard</h2>
      <p className="academy-muted">Use practice coverage and the latest mock result to decide what to study next. This is not an exam-pass probability.</p>
      <div className="academy-progress-stats">
        <div><strong>{Object.keys(saved.progress).length} / 100</strong><span>Unique practice questions answered</span></div>
        <div><strong>{latest ? Math.round(latest.correct / latest.total * 100) + "%" : "—"}</strong><span>Latest mock raw accuracy</span></div>
      </div>
      <div className="academy-recommendations">
        {recommendations.map((d,i) => <article key={d.id} className="academy-card">
          <h3>{d.title}</h3>
          {i === 0 && d.priority < 3 && <span className="academy-chip">Suggested next</span>}
          <progress aria-label={d.title + " practice coverage"} value={d.attempted} max={d.total} />
          <p>{d.attempted}/{d.total} practice attempted · {d.correct} correct</p>
          <p>{d.mock ? d.mock.correct + "/" + d.mock.total + " correct on latest mock" : "No mock result yet"}</p>
          <div className="academy-actions">
            <a className="academy-secondary" href={"/academy/sc-300#" + d.id}>Study guide</a>
            <a className="academy-secondary" href={"/academy/sc-300/practice?domain=" + d.id + (d.missed ? "&filter=missed" : d.attempted < d.total ? "&filter=unattempted" : "")}>{d.missed ? "Review missed" : d.attempted < d.total ? "Try unanswered" : "Practice again"}</a>
          </div>
        </article>)}
      </div>
      <h3>Recent mock attempts</h3>
      {saved.history.length ? <ul className="academy-history">{saved.history.map((r,i) => <li key={r.date + i}>{new Date(r.date).toLocaleDateString()} · {r.correct}/{r.total} correct · {r.expired ? "Time expired" : "Submitted"}</li>)}</ul> : <p>No completed attempts yet.</p>}
      <p className="academy-note">{saved.available ? "Up to 10 result summaries are stored locally on this browser." : "Local storage unavailable; summaries may be lost when you leave."} Your existing practice progress is not changed by a mock exam.</p>
      {reset ? <div className="academy-actions"><button className="academy-secondary" onClick={() => { save([]); setReset(false); }}>Clear mock history</button><button className="academy-secondary" onClick={() => setReset(false)}>Cancel</button></div> : <button className="academy-secondary" disabled={!saved.history.length} onClick={() => setReset(true)}>Reset mock history</button>}
    </section>
  );

  const setup = (
    <section className="academy-panel">
      <h2>Choose a mock exam</h2>
      <div className="academy-mock-choices">
        {mockFormats.map(f => <label key={f.id} className="academy-option">
          <input type="radio" name="mock-format" checked={formatId === f.id} onChange={() => setFormatId(f.id)} />
          <span><strong>{f.label}</strong><br />{f.count} questions · {f.minutes} minutes</span>
        </label>)}
      </div>
      <p>Answers and explanations appear only after submission. Leaving or refreshing discards an in-progress attempt. For an untimed session, use the practice center.</p>
      <button className="academy-primary" onClick={start}>Start timed mock</button>
    </section>
  );

  const exam = active && (
    <section className="academy-panel academy-question">
      <div className="academy-practice-heading">
        <span className="academy-chip">Question {index+1} of {attempt.questions.length}</span>
        <strong className={seconds <= 60 ? "academy-timer academy-timer-low" : "academy-timer"} aria-label="Time remaining">{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,"0")}</strong>
      </div>
      <progress aria-label="Questions answered" value={Object.keys(answers).length} max={attempt.questions.length} />
      <h2 tabIndex={-1} ref={headingRef}>{question.prompt}</h2>
      <fieldset className="academy-options">
        <legend>Choose one answer</legend>
        {question.order.map(i => <label key={i} className="academy-option"><input type="radio" name={question.id} checked={answers[question.id] === i} onChange={() => answer(i)} /><span>{question.choices[i]}</span></label>)}
      </fieldset>
      <label className="academy-check"><input type="checkbox" checked={!!marked[question.id]} onChange={e => setMarked(m => ({ ...m, [question.id]: e.target.checked }))} /> Flag for review</label>
      <div className="academy-actions">
        <button className="academy-secondary" disabled={!index} onClick={() => setIndex(i => i-1)}>Previous</button>
        <button className="academy-primary" disabled={index+1 === attempt.questions.length} onClick={() => setIndex(i => i+1)}>Next question</button>
        <button className="academy-secondary" onClick={() => setConfirm(true)}>Submit mock</button>
      </div>
      <h3 className="academy-mock-nav-title">Question navigator</h3>
      <div className="academy-mock-nav">
        {attempt.questions.map((q,i) => <button type="button" key={q.id} className={"academy-secondary" + (i===index ? " current" : "") + (Number.isInteger(answers[q.id]) ? " answered" : "")} aria-current={i===index ? "step" : undefined} aria-label={"Question "+(i+1)+(Number.isInteger(answers[q.id]) ? ", answered" : ", unanswered")+(marked[q.id] ? ", flagged" : "")} onClick={() => setIndex(i)}>{i+1}{marked[q.id] ? " ⚑" : ""}</button>)}
      </div>
      {confirm && <div className="academy-scenario" role="alert"><p>{attempt.questions.length-Object.keys(answers).length} unanswered. Submit now? Unanswered questions count as incorrect.</p><div className="academy-actions"><button className="academy-primary" onClick={() => finish(false)}>Confirm submission</button><button className="academy-secondary" onClick={() => setConfirm(false)}>Keep working</button></div></div>}
    </section>
  );

  const review = result && (
    <section className="academy-panel">
      <h2 tabIndex={-1} ref={headingRef}>{result.expired ? "Time expired — mock submitted" : "Mock exam complete"}</h2>
      <p className="academy-result">{result.correct} / {result.total} correct · {Math.round(result.correct/result.total*100)}%</p>
      <p>{result.answered} answered · {result.total-result.answered} unanswered. This is a raw practice score, not a Microsoft scaled exam score.</p>
      <h3>Review answers</h3>
      <label className="academy-check"><input type="checkbox" checked={onlyMissed} onChange={e => setOnlyMissed(e.target.checked)} /> Show incorrect or unanswered only</label>
      {attempt.questions.filter(q => !onlyMissed || answers[q.id] !== q.correctIndex).map(q => <details key={q.id} className="academy-mock-review">
        <summary>{answers[q.id] === q.correctIndex ? "Correct" : Number.isInteger(answers[q.id]) ? "Incorrect" : "Unanswered"} — {q.prompt}</summary>
        <p>Your answer: {Number.isInteger(answers[q.id]) ? q.choices[answers[q.id]] : "Not answered"}</p>
        <p><strong>Correct answer: {q.choices[q.correctIndex]}</strong></p><p>{q.explanation}</p><a href={q.source.url} target="_blank" rel="noopener noreferrer">Microsoft Learn: {q.source.label}</a>
      </details>)}
      <div className="academy-actions"><button className="academy-primary" onClick={() => { setAttempt(null); setResult(null); }}>Choose another mock</button><a className="academy-secondary" href="/academy/sc-300/practice">Return to practice</a></div>
    </section>
  );
  const page = academyPages.find(p => p.id === "academy-sc300-mock");
  return <><PageMeta title={page.title} description={page.description} path={page.path} type="website" schema={academySchema(page)} />
    <MockContent controls={<>{active ? exam : result ? review : setup}{!active && dashboard}</>} /></>;
}
