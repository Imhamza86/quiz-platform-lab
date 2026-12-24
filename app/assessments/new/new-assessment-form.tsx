"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
export function NewAssessmentForm(){
 const [title,setTitle]=useState(""),[subject,setSubject]=useState(""),[group,setGroup]=useState(""),[description,setDescription]=useState(""),[message,setMessage]=useState("");
 function submit(event:FormEvent<HTMLFormElement>){event.preventDefault();if(!title.trim()||!subject||!group){setMessage("Add a title, subject and learner group to continue.");return;}setMessage("Your details are valid. Saving is not available in this preview because the database is not connected.");}
 return <form className="assessment-form" onSubmit={submit} noValidate>
  <div className="form-section-heading"><span>01</span><div><strong>Assessment details</strong><small>Give this assessment a clear identity.</small></div></div>
  <label className="field-label" htmlFor="assessment-title">Assessment title <span>Required</span></label><input id="assessment-title" className="form-input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Forces and motion — unit check" maxLength={100} required/>
  <div className="form-two-col"><div><label className="field-label" htmlFor="subject">Subject <span>Required</span></label><select id="subject" className="form-input" value={subject} onChange={e=>setSubject(e.target.value)} required><option value="">Choose a subject</option>{["Mathematics","Science","Physics","Chemistry","Biology","English","History","Other"].map(x=><option key={x}>{x}</option>)}</select></div><div><label className="field-label" htmlFor="group">Learner group <span>Required</span></label><select id="group" className="form-input" value={group} onChange={e=>setGroup(e.target.value)} required><option value="">Choose a group</option>{["Grade 8","Grade 9","Grade 10","Grade 11","Grade 12","Other / custom group"].map(x=><option key={x}>{x}</option>)}</select></div></div>
  <label className="field-label" htmlFor="description">Learning context <span>Optional</span></label><textarea id="description" className="form-input form-textarea" value={description} onChange={e=>setDescription(e.target.value)} placeholder="What should learners demonstrate by completing this assessment?" maxLength={600} rows={4}/><div className="character-count">{description.length}/600</div>
  <div className="form-divider"/><div className="form-section-heading"><span>02</span><div><strong>Next steps</strong><small>Question design and delivery settings come next.</small></div></div>
  <div className="next-step-note"><span className="next-step-icon">↗</span><div><strong>Keep the first version focused.</strong><p>Question types, timing, attempts and grading rules will be configured in the next authoring stage.</p></div></div>
  <div className="form-actions"><Link href="/" className="secondary-button">Cancel</Link><button className="primary-button" type="submit">Validate details <span aria-hidden="true">→</span></button></div>{message&&<p className="form-message" role="status">{message}</p>}
 </form>;
}
