import Link from "next/link";
import { NewAssessmentForm } from "./new-assessment-form";
export default function NewAssessmentPage(){
 return <main className="form-page"><header className="form-topbar"><Link href="/" className="form-brand"><span className="brand-symbol">a<span>.</span></span><span>ASSESSMENT WORKSPACE</span></Link><span className="preview-pill"><span/>Prototype · local-only</span></header><div className="form-content"><Link href="/" className="back-link">← Back to overview</Link><div className="eyebrow">ASSESSMENT AUTHORING <span className="eyebrow-line"/></div><h1>Create an assessment</h1><p className="form-intro">Start with the essentials. Structure, delivery settings and review controls will build on this foundation.</p><NewAssessmentForm/><p className="form-footnote">This is an interface prototype. Drafts are not saved to a server or database yet.</p></div></main>;
}
