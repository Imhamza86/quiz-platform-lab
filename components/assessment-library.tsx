"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type SavedAssessment={id:string;title:string;subject:string;group:string;description?:string;status:string;updatedAt?:string;questions?:Array<{id:string;type:string;prompt:string;options:string[];correctIndex:number;expectedAnswer:string;points:number}>;totalPoints?:number};
const key="assessment-workspace:assessments:v1";
export function AssessmentLibrary(){
 const [items,setItems]=useState<SavedAssessment[]>([]);
 const [query,setQuery]=useState("");
 const [ready,setReady]=useState(false);
 const [notice,setNotice]=useState("");
 useEffect(()=>{const timer=window.setTimeout(()=>{try{const parsed=JSON.parse(window.localStorage.getItem(key)||"[]") as SavedAssessment[];setItems(Array.isArray(parsed)?parsed.filter(x=>x&&x.id&&x.title):[])}catch{setNotice("Saved assessments could not be read from this browser.")}setReady(true)},0);return()=>window.clearTimeout(timer)},[]);
 const filtered=useMemo(()=>items.filter(item=>[item.title,item.subject,item.group].join(" ").toLowerCase().includes(query.trim().toLowerCase())),[items,query]);
 function remove(id:string){if(!window.confirm("Delete this assessment from this browser? This cannot be undone."))return;const next=items.filter(item=>item.id!==id);try{window.localStorage.setItem(key,JSON.stringify(next));setItems(next);setNotice("Assessment deleted from this browser.")}catch{setNotice("Could not update browser storage.")}}
 return <div className="library-shell">
  <div className="library-toolbar"><label className="library-search"><span aria-hidden="true">⌕</span><span className="sr-only">Search saved assessments</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by title, subject or group"/></label><Link href="/assessments/new" className="primary-button">＋ Create assessment</Link></div>
  {notice&&<p className="form-message" role="status">{notice}</p>}
  {!ready?<div className="question-loading" role="status">Loading saved assessments…</div>:filtered.length===0?<section className="library-empty"><span className="empty-mark">✳</span><h2>{items.length?"No matching assessments":"Your library is ready"}</h2><p>{items.length?"Try another search term.":"Create an assessment and save it here. Saved work is stored locally in this browser."}</p><Link href="/assessments/new" className="primary-button">Create your first assessment</Link></section>:<div className="library-list">{filtered.map(item=><article className="library-card" key={item.id}><div className="library-card-mark">{item.subject.slice(0,1).toUpperCase()}</div><div className="library-card-main"><span className="section-kicker">{item.subject} · {item.group}</span><h2>{item.title}</h2><p>{item.description||"No learning context added."}</p><div className="library-meta"><span>{item.questions?.length||0} questions</span><span>{item.totalPoints||item.questions?.reduce((n,q)=>n+q.points,0)||0} total marks</span><span>Saved locally</span></div></div><div className="library-card-actions"><span className="draft-state"><span/> BROWSER DRAFT</span><Link href={`/assessments/${encodeURIComponent(item.id)}`} className="secondary-button">Open assessment →</Link><button type="button" className="remove-question" onClick={()=>remove(item.id)}>Delete</button></div></article>)}</div>}
  <p className="form-footnote">These records are stored only in this browser profile. They are not backed up, shared with learners or synced across devices.</p>
 </div>;
}
