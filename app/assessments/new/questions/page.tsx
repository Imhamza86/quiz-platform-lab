import Link from "next/link";
import { QuestionBuilder } from "./question-builder";

export default function QuestionsPage() {
  return (
    <main className="form-page">
      <header className="form-topbar">
        <Link href="/" className="form-brand"><span className="brand-symbol">a<span>.</span></span><span>ASSESSMENT WORKSPACE</span></Link>
        <span className="preview-pill"><span />Prototype · tab-local draft</span>
      </header>
      <div className="question-content">
        <Link href="/assessments/new" className="back-link">← Back to assessment details</Link>
        <div className="eyebrow">ASSESSMENT AUTHORING <span className="eyebrow-line" /></div>
        <h1>Build your questions</h1>
        <p className="form-intro">Shape the assessment one question at a time. Choose the correct answer and set the marks for each item.</p>
        <QuestionBuilder />
        <p className="form-footnote">Prototype only · drafts stay in this browser tab and are not sent to a server.</p>
      </div>
    </main>
  );
}
