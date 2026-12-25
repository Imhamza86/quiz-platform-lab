"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Draft = {
  title: string;
  subject: string;
  group: string;
  description: string;
  questions?: Question[];
  updatedAt?: string;
};

type Question = {
  id: string;
  type: "multiple_choice" | "short_answer";
  prompt: string;
  options: string[];
  correctIndex: number;
  expectedAnswer: string;
  points: number;
};

const STORAGE_KEY = "assessment-workspace:draft";

function makeQuestion(): Question {
  return {
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type: "multiple_choice",
    prompt: "",
    options: ["", "", "", ""],
    correctIndex: 0,
    expectedAnswer: "",
    points: 1
  };
}

export function QuestionBuilder() {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const raw = window.sessionStorage.getItem(STORAGE_KEY);
        if (!raw) {
          setError("There is no assessment draft in this browser tab yet. Start with the assessment details first.");
          setReady(true);
          return;
        }
        const parsed = JSON.parse(raw) as Draft;
        if (!parsed.title || !parsed.subject || !parsed.group) {
          setError("The saved assessment details are incomplete. Return to the details step and try again.");
          setReady(true);
          return;
        }
        setDraft(parsed);
        setQuestions(parsed.questions?.length ? parsed.questions : [makeQuestion()]);
      } catch {
        setError("The temporary draft could not be read. Return to the details step to start again.");
      }
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  function updateQuestion(id: string, patch: Partial<Question>) {
    setQuestions((current) => current.map((question) => question.id === id ? { ...question, ...patch } : question));
    setMessage("");
  }

  function addOption(question: Question) {
    if (question.options.length >= 6) { setMessage("A multiple-choice question can have up to six options."); return; }
    updateQuestion(question.id, { options: [...question.options, ""] });
  }

  function removeOption(question: Question, index: number) {
    if (question.options.length <= 2) { setMessage("Keep at least two answer options."); return; }
    const options = question.options.filter((_, optionIndex) => optionIndex !== index);
    const correctIndex = question.correctIndex === index ? 0 : question.correctIndex > index ? question.correctIndex - 1 : question.correctIndex;
    updateQuestion(question.id, { options, correctIndex });
  }

  function duplicateQuestion(question: Question) {
    const copy = { ...question, id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, options: [...question.options] };
    setQuestions(current => { const index = current.findIndex(item => item.id === question.id); const next = [...current]; next.splice(index + 1, 0, copy); return next; });
    setMessage("");
  }

  function moveQuestion(question: Question, direction: -1 | 1) {
    setQuestions(current => { const index = current.findIndex(item => item.id === question.id), target = index + direction; if (target < 0 || target >= current.length) return current; const next = [...current]; [next[index], next[target]] = [next[target], next[index]]; return next; });
    setMessage("");
  }

  function updateOption(question: Question, index: number, value: string) {
    const options = [...question.options];
    options[index] = value;
    updateQuestion(question.id, { options });
  }

  function saveDraft() {
    if (!draft) return;
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...draft,
        questions,
        updatedAt: new Date().toISOString()
      }));
      setMessage("Draft saved in this browser tab. It is not stored on a server yet.");
    } catch {
      setMessage("The browser could not save this temporary draft. Check storage settings and try again.");
    }
  }

  function publishAssessment() {
    if (!draft) return;
    const incomplete = questions.findIndex((question) => {
      if (!question.prompt.trim() || question.points < 1) return true;
      if (question.type === "short_answer") return !question.expectedAnswer.trim();
      return question.options.filter((option) => option.trim()).length < 2 || !question.options[question.correctIndex]?.trim();
    });
    if (questions.length === 0 || incomplete !== -1) {
      setMessage(questions.length === 0 ? "Add at least one question before saving this assessment." : `Question ${incomplete + 1} is incomplete. Add its prompt, valid answers and marks.`);
      return;
    }
    try {
      const key = "assessment-workspace:assessments:v1";
      const existing = JSON.parse(window.localStorage.getItem(key) || "[]") as Array<Record<string, unknown>>;
      const id = `AS-${Date.now().toString(36).toUpperCase()}`;
      const record = { ...draft, id, questions, status: "Draft", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), totalPoints: questions.reduce((sum, question) => sum + question.points, 0) };
      window.localStorage.setItem(key, JSON.stringify([record, ...existing]));
      window.sessionStorage.removeItem(STORAGE_KEY);
      router.push(`/?created=${encodeURIComponent(id)}`);
    } catch {
      setMessage("Could not save this assessment in browser storage. Check available storage and try again.");
    }
  }

  function validateQuestions() {
    const incomplete = questions.findIndex((question) => {
      const filledOptions = question.options.filter((option) => option.trim());
      const invalidBase = !question.prompt.trim() || question.points < 1;
      if (question.type === "short_answer") return invalidBase || !question.expectedAnswer.trim();
      return invalidBase || filledOptions.length < 2 || !question.options[question.correctIndex]?.trim();
    });
    if (questions.length === 0) {
      setMessage("Add at least one question before validating the assessment.");
      return;
    }
    if (incomplete !== -1) {
      setMessage(`Question ${incomplete + 1} needs a prompt, at least two options, a correct answer and at least one mark.`);
      return;
    }
    saveDraft();
    setMessage("Question set validated locally. Delivery settings and server-side saving are not connected yet.");
  }

  if (!ready) {
    return <div className="question-loading" role="status">Loading your tab-local draft…</div>;
  }

  if (error || !draft) {
    return (
      <section className="assessment-form question-empty">
        <strong>Draft not found</strong>
        <p>{error || "Start by entering the assessment details."}</p>
        <Link className="primary-button" href="/assessments/new">Return to assessment details</Link>
      </section>
    );
  }

  return (
    <div className="question-builder">
      <section className="draft-summary">
        <div>
          <span className="section-kicker">CURRENT ASSESSMENT</span>
          <h2>{draft.title}</h2>
          <p>{draft.subject} <span>·</span> {draft.group}</p>
        </div>
        <span className="draft-state"><span /> LOCAL DRAFT</span>
      </section>

      <div className="question-builder-heading">
        <div><h2>Questions <span>{questions.length}</span></h2><p>Multiple choice and short-answer questions</p></div>
        <button className="secondary-button" type="button" onClick={() => { setQuestions((current) => [...current, makeQuestion()]); setMessage(""); }}>+ Add question</button>
      </div>

      <div className="question-stack">
        {questions.map((question, index) => (
          <section className="question-card" key={question.id}>
            <div className="question-card-top">
              <div className="question-number">QUESTION {String(index + 1).padStart(2, "0")}</div>
              <div className="question-card-actions">
                <label className="question-type-field">Type <select aria-label={`Question type for question ${index + 1}`} value={question.type} onChange={(event) => updateQuestion(question.id, { type: event.target.value as Question["type"] })}><option value="multiple_choice">Multiple choice</option><option value="short_answer">Short answer</option></select></label>
                <label className="points-field">Marks <input aria-label={`Marks for question ${index + 1}`} type="number" min="1" max="100" value={question.points} onChange={(event) => updateQuestion(question.id, { points: Number(event.target.value) })} /></label>
                <button className="remove-question" type="button" onClick={() => moveQuestion(question, -1)} disabled={index===0} aria-label={`Move question ${index + 1} up`}>↑</button>
                <button className="remove-question" type="button" onClick={() => moveQuestion(question, 1)} disabled={index===questions.length-1} aria-label={`Move question ${index + 1} down`}>↓</button>
                <button className="remove-question" type="button" onClick={() => duplicateQuestion(question)}>Duplicate</button>
                <button className="remove-question" type="button" aria-label={`Remove question ${index + 1}`} onClick={() => { setQuestions((current) => current.filter((item) => item.id !== question.id)); setMessage(""); }}>Remove</button>
              </div>
            </div>
            <label className="field-label" htmlFor={`prompt-${question.id}`}>Question prompt <span>Required</span></label>
            <textarea id={`prompt-${question.id}`} className="form-input form-textarea question-prompt" rows={3} maxLength={800} value={question.prompt} onChange={(event) => updateQuestion(question.id, { prompt: event.target.value })} placeholder="Write a clear, focused question…" />
            {question.type === "multiple_choice" ? (
              <>
                <div className="options-heading"><strong>Answer options</strong><span>Select the correct answer</span><button className="text-action" type="button" onClick={() => addOption(question)}>＋ Add option</button></div>
                <div className="option-list">
                  {question.options.map((option, optionIndex) => (
                    <div className={question.correctIndex === optionIndex ? "option-row correct" : "option-row"} key={optionIndex}>
                      <label className="correct-selector" aria-label={`Mark option ${optionIndex + 1} as correct`}>
                        <input type="radio" name={`correct-${question.id}`} checked={question.correctIndex === optionIndex} onChange={() => updateQuestion(question.id, { correctIndex: optionIndex })} />
                        <span>{String.fromCharCode(65 + optionIndex)}</span>
                      </label>
                      <input className="form-input option-input" aria-label={`Option ${optionIndex + 1} for question ${index + 1}`} value={option} maxLength={240} onChange={(event) => updateOption(question, optionIndex, event.target.value)} placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`} />
                      {question.correctIndex === optionIndex && <span className="correct-label">Correct</span>}
                      <button className="remove-question option-remove" type="button" disabled={question.options.length<=2} aria-label={`Remove option ${optionIndex + 1} from question ${index + 1}`} onClick={() => removeOption(question, optionIndex)}>×</button>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="short-answer-guidance">
                <label className="field-label" htmlFor={`guidance-${question.id}`}>Expected answer / marking guidance <span>Required</span></label>
                <textarea id={`guidance-${question.id}`} className="form-input form-textarea" rows={3} maxLength={600} value={question.expectedAnswer} onChange={(event) => updateQuestion(question.id, { expectedAnswer: event.target.value })} placeholder="Describe the key points a good answer should include…" />
              </div>
            )}
          </section>
        ))}
        {questions.length === 0 && <div className="empty-state"><strong>No questions yet</strong><span>Add your first question to begin.</span></div>}
      </div>

      <div className="question-actions">
        <Link className="secondary-button" href="/assessments/new">Back to details</Link>
        <div><button className="secondary-button" type="button" onClick={saveDraft}>Save local draft</button><button className="secondary-button" type="button" onClick={validateQuestions}>Validate question set</button><button className="primary-button" type="button" onClick={publishAssessment}>Save assessment →</button></div>
      </div>
      {message && <p className="form-message" role="status">{message}</p>}
      <p className="question-boundary">Saving stores this assessment in this browser only. It is not published to learners and is not synced to a server.</p>
    </div>
  );
}
