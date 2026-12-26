import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { sc300, academyPages, academySchema } from "../../data/academy.js";
import { PROGRESS_KEY, parseProgress, progressSummary, questionsFor, shuffled } from "../../data/academyProgress.js";
import PageMeta from "../../components/PageMeta";
import { PracticeContent } from "./practiceContent.js";
import "./Academy.css";

function loadProgress() {
  try { return { progress: parseProgress(localStorage.getItem(PROGRESS_KEY)), storage: true }; }
  catch { return { progress: {}, storage: false }; }
}

export default function Practice() {
  const { search } = useLocation();
  const requested = new URLSearchParams(search).get("domain");
  const initialDomain = sc300.domains.some(d => d.id === requested) ? requested : "all";
  const [domain, setDomain] = useState(initialDomain);
  const [mode, setMode] = useState("quiz");
  const [size, setSize] = useState("10");
  const [missed, setMissed] = useState(new URLSearchParams(search).get("filter") === "missed");
  const [unattempted, setUnattempted] = useState(new URLSearchParams(search).get("filter") === "unattempted");
  const [saved, setSaved] = useState(loadProgress);
  const [session, setSession] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const headingRef = useRef(null);

  const summary = progressSummary(saved.progress);
  const pool = questionsFor(domain, saved.progress, missed, unattempted);
  const question = session[index];

  useEffect(() => {
    if (question && !finished) headingRef.current?.focus();
  }, [question, finished]);

  function persist(progress) {
    let storage = true;
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); }
    catch { storage = false; }
    setSaved({ progress, storage });
  }

  function start() {
    const count = size === "all" ? pool.length : Math.min(Number(size), pool.length);
    setSession(shuffled(pool).slice(0, count).map(q => ({
      ...q, order: shuffled(q.choices.map((_, i) => i)),
    })));
    setIndex(0); setSelected(null); setRevealed(false); setResults([]); setFinished(false);
  }

  function check() {
    if (selected === null || revealed || mode !== "quiz") return;
    const correct = selected === question.correctIndex;
    setResults([...results, { id: question.id, correct }]);
    persist({ ...saved.progress, [question.id]: correct });
    setRevealed(true);
  }

  function next() {
    if (!revealed) return;
    if (index + 1 === session.length) { setFinished(true); return; }
    setIndex(index + 1); setSelected(null); setRevealed(false);
  }

  function returnToSetup() {
    setSession([]); setFinished(false); setIndex(0); setSelected(null); setRevealed(false);
  }

  const setup = (
    <section className="academy-panel academy-practice-panel">
      <div className="academy-practice-heading"><h2>Your study session</h2><span className="academy-chip">{pool.length} available</span></div>
      <div className="academy-practice-form">
        <label>Exam domain
          <select value={domain} onChange={e => setDomain(e.target.value)}>
            <option value="all">All domains (100)</option>
            {sc300.domains.map((d, i) => <option key={d.id} value={d.id}>Week {i + 1}: {d.title} (25)</option>)}
          </select>
        </label>
        <label>Study mode
          <select value={mode} onChange={e => setMode(e.target.value)}>
            <option value="quiz">Practice quiz</option><option value="flashcards">Flashcards</option>
          </select>
        </label>
        <label>Session length
          <select value={size} onChange={e => setSize(e.target.value)}>
            <option value="5">5 questions</option><option value="10">10 questions</option>
            <option value="25">Up to 25 questions</option><option value="all">All available questions</option>
          </select>
        </label>
      </div>
      <label className="academy-check"><input type="checkbox" checked={missed} onChange={e => { setMissed(e.target.checked); if (e.target.checked) setUnattempted(false); }} /> Review previously missed questions only</label>
      <label className="academy-check"><input type="checkbox" checked={unattempted} onChange={e => { setUnattempted(e.target.checked); if (e.target.checked) setMissed(false); }} /> Practice unanswered questions only</label>
      {pool.length === 0 && <p role="status">No questions in this selection. Uncheck the filter to study the full set.</p>}
      <button className="academy-primary" disabled={!pool.length} onClick={start}>{mode === "quiz" ? "Start practice" : "Start flashcards"}</button>
    </section>
  );

  const progress = (
    <section className="academy-panel">
      <h2>Your progress on this browser</h2>
      <div className="academy-progress-stats">
        <div><strong>{summary.attempted} / {summary.total}</strong><span>Unique questions attempted</span></div>
        <div><strong>{summary.attempted ? Math.round(summary.correct / summary.attempted * 100) + "%" : "—"}</strong><span>Latest-answer accuracy</span></div>
      </div>
      <div className="academy-progress-grid">
        {sc300.domains.map((d, i) => {
          const s = progressSummary(saved.progress, questionsFor(d.id, saved.progress));
          return <div key={d.id}><span>Week {i + 1}: {d.title}</span><progress value={s.attempted} max={s.total} aria-label={d.title + " questions attempted"} /><small>{s.attempted}/{s.total} attempted · {s.correct} correct</small></div>;
        })}
      </div>
      <p className="academy-note">{saved.storage ? "Only latest quiz outcomes are saved locally in this browser. Clearing browser data removes them." : "Browser storage is unavailable; progress will last only for this visit."} Flashcards do not affect scores. Practice accuracy is not an exam readiness estimate.</p>
      {confirmReset ? <div className="academy-actions"><button className="academy-secondary" onClick={() => { persist({}); setConfirmReset(false); }}>Clear saved progress</button><button className="academy-secondary" onClick={() => setConfirmReset(false)}>Cancel</button></div>
        : <button className="academy-secondary" disabled={!summary.attempted} onClick={() => setConfirmReset(true)}>Reset progress</button>}
    </section>
  );

  const active = question && !finished && (
    <section className="academy-panel academy-question" aria-label="Current study question">
      <div className="academy-practice-heading"><span className="academy-chip">{mode === "quiz" ? "Practice quiz" : "Flashcard"} · {index + 1} of {session.length}</span><button className="academy-secondary" onClick={returnToSetup}>End session</button></div>
      <progress aria-label="Session progress" value={index + (revealed ? 1 : 0)} max={session.length} />
      <p className="academy-muted">{sc300.domains.find(d => d.id === question.domain)?.title}</p>
      <h2 tabIndex={-1} ref={headingRef}>{question.prompt}</h2>
      {mode === "quiz" && <fieldset className="academy-options" disabled={revealed}>
        <legend>Choose one answer</legend>
        {question.order.map(i => <label key={i} className={revealed && i === question.correctIndex ? "academy-option correct" : revealed && selected === i ? "academy-option incorrect" : "academy-option"}>
          <input type="radio" name={question.id} checked={selected === i} onChange={() => setSelected(i)} />
          <span>{question.choices[i]} {revealed && i === question.correctIndex && <strong> — Correct answer</strong>} {revealed && selected === i && i !== question.correctIndex && <strong> — Your answer</strong>}</span>
        </label>)}
      </fieldset>}
      {!revealed && <button className="academy-primary" disabled={mode === "quiz" && selected === null} onClick={mode === "quiz" ? check : () => setRevealed(true)}>{mode === "quiz" ? "Check answer" : "Reveal answer"}</button>}
      {revealed && <>
        <div className="academy-scenario academy-feedback" aria-live="polite">
          <h3>{mode === "flashcards" ? "Answer" : selected === question.correctIndex ? "Correct!" : "Not quite"}</h3>
          <p><strong>{question.choices[question.correctIndex]}</strong></p><p>{question.explanation}</p>
          <a href={question.source.url} target="_blank" rel="noopener noreferrer">Microsoft Learn: {question.source.label} (opens in a new tab)</a>
        </div>
        <button className="academy-primary" onClick={next}>{index + 1 === session.length ? "Finish session" : "Next question"}</button>
      </>}
    </section>
  );

  const result = finished && (
    <section className="academy-panel" aria-live="polite">
      <h2>Session complete</h2>
      {mode === "quiz" ? <><p className="academy-result">{results.filter(r => r.correct).length} / {results.length} correct</p>
        <p>Review any missed questions or try another domain. This practice score is not Microsoft's scaled exam score.</p></>
        : <p>{session.length} flashcards reviewed. No quiz score was recorded.</p>}
      <button className="academy-primary" onClick={returnToSetup}>Choose another session</button>
      <a className="academy-secondary academy-back" href="/academy/sc-300#study-plan">Return to study plan</a>
    </section>
  );
  const page = academyPages.find(p => p.id === "academy-sc300-practice");
  return <><PageMeta title={page.title} description={page.description} path={page.path} type="website" schema={academySchema(page)} />
    <PracticeContent controls={<>{session.length ? (finished ? result : active) : setup}{progress}</>} /></>;
}
