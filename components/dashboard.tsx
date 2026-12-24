"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
type Status = "In progress" | "Scheduled" | "Reviewed";
type Assessment = {id:string;title:string;subject:string;group:string;updated:string;status:Status;responses:string;accent:string};
const records:Assessment[] = [
 {id:"AS-024",title:"Foundations of mechanics",subject:"Physics",group:"Grade 11 · Section A",updated:"Updated 2 hours ago",status:"In progress",responses:"18 / 32",accent:"violet"},
 {id:"AS-023",title:"Algebra & functions",subject:"Mathematics",group:"Grade 10 · Section B",updated:"Updated yesterday",status:"Scheduled",responses:"Starts 09:30",accent:"blue"},
 {id:"AS-022",title:"Cell structure checkpoint",subject:"Biology",group:"Grade 9 · Section A",updated:"Updated 2 days ago",status:"Reviewed",responses:"28 submissions",accent:"green"},
 {id:"AS-021",title:"Reading comprehension",subject:"English",group:"Grade 8 · Section C",updated:"Updated 4 days ago",status:"Reviewed",responses:"25 submissions",accent:"amber"}
];
const filters=["All","In progress","Scheduled","Reviewed"] as const;
type Filter=(typeof filters)[number];
function Icon({name}:{name:"grid"|"book"|"layers"|"chart"|"settings"|"plus"|"search"|"arrow"|"clock"|"check"|"menu"}) {
 const paths:Record<string,React.ReactNode>={
  grid:<><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></>,
  book:<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v13A2.5 2.5 0 0 1 6.5 16H20M8 7h8"/></>,
  layers:<><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  chart:<><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 6-7"/></>,
  settings:<><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 2Z"/></>,
  plus:<><path d="M12 5v14M5 12h14"/></>,search:<><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></>,
  arrow:<><path d="M5 12h14M13 6l6 6-6 6"/></>,clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check:<path d="m5 12 4 4L19 6"/>,menu:<><path d="M4 7h16M4 12h16M4 17h16"/></>
 };
 return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
function statusClass(status:Status){return status.toLowerCase().replaceAll(" ","-");}
export function Dashboard(){
 const [filter,setFilter]=useState<Filter>("All"),[query,setQuery]=useState("");
 const visible=useMemo(()=>records.filter((r)=>{
  const matchesFilter=filter==="All"||r.status===filter, q=query.trim().toLowerCase();
  return matchesFilter&&(!q||[r.title,r.subject,r.group].join(" ").toLowerCase().includes(q));
 }),[filter,query]);
 return <div className="app-shell">
  <aside className="sidebar">
   <Link className="brand" href="/" aria-label="Assessment Workspace home"><span className="brand-symbol">a<span>.</span></span><span className="brand-copy"><strong>ASSESSMENT</strong><small>WORKSPACE PREVIEW</small></span></Link>
   <div className="workspace-switcher"><span className="workspace-avatar">N</span><span><strong>Northfield Academy</strong><small>Demo workspace</small></span><span className="switcher-chevron">⌄</span></div>
   <div className="nav-label">WORKSPACE</div>
   <nav className="primary-nav" aria-label="Main navigation">
    <a className="nav-link active" href="#overview"><Icon name="grid"/>Overview</a><a className="nav-link" href="#assessments"><Icon name="book"/>Assessments</a><a className="nav-link" href="#question-bank"><Icon name="layers"/>Question bank</a><a className="nav-link" href="#insights"><Icon name="chart"/>Insights</a>
   </nav>
   <div className="sidebar-bottom"><div className="privacy-note"><span className="privacy-dot"/><div><strong>Preview environment</strong><small>Sample data only. No learner records.</small></div></div><a className="nav-link muted" href="#about"><Icon name="settings"/>Workspace settings</a><div className="profile-row"><div className="profile-avatar">ED</div><div><strong>Educator demo</strong><small>Preview account</small></div><span className="profile-menu">···</span></div></div>
  </aside>
  <main className="main-area" id="overview">
   <header className="topbar"><div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>Overview</strong></div><div className="topbar-actions"><span className="preview-pill"><span/>Prototype · sample data</span><button className="icon-button" type="button" aria-label="Menu"><Icon name="menu"/></button></div></header>
   <div className="content-wrap">
    <section className="welcome-row"><div><div className="eyebrow">WORKSPACE OVERVIEW <span className="eyebrow-line"/></div><h1>Good morning, educator.</h1><p className="welcome-copy">A clearer view of the work that moves learning forward.</p></div><Link className="primary-button" href="/assessments/new"><Icon name="plus"/>Create assessment</Link></section>
    <section className="metric-grid" aria-label="Illustrative workspace metrics">
     <article className="metric-card"><div className="metric-top"><span>ASSESSMENTS</span><span className="metric-icon violet"><Icon name="book"/></span></div><div className="metric-value">12</div><div className="metric-foot"><span className="metric-neutral">Illustrative</span><span>Across 4 subjects</span></div></article>
     <article className="metric-card"><div className="metric-top"><span>IN PROGRESS</span><span className="metric-icon blue"><Icon name="clock"/></span></div><div className="metric-value">03</div><div className="metric-foot"><span className="metric-neutral">Illustrative</span><span>2 groups active</span></div></article>
     <article className="metric-card"><div className="metric-top"><span>TO REVIEW</span><span className="metric-icon amber"><Icon name="layers"/></span></div><div className="metric-value">18</div><div className="metric-foot"><span className="metric-neutral">Illustrative</span><span>Across 2 assessments</span></div></article>
     <article className="metric-card"><div className="metric-top"><span>FEEDBACK SHARED</span><span className="metric-icon green"><Icon name="check"/></span></div><div className="metric-value">86<span className="metric-suffix">%</span></div><div className="metric-foot"><span className="metric-neutral">Illustrative</span><span>Example completion rate</span></div></article>
    </section>
    <section className="work-panel" id="assessments">
     <div className="panel-heading"><div><div className="section-kicker">YOUR WORKSPACE</div><h2>Assessment activity</h2><p>Keep creation, delivery and review moving in one place.</p></div><Link className="text-link" href="/assessments/new">New assessment <Icon name="arrow"/></Link></div>
     <div className="toolbar"><div className="filter-tabs" role="group" aria-label="Filter assessments">{filters.map(item=><button key={item} type="button" className={filter===item?"filter-tab selected":"filter-tab"} onClick={()=>setFilter(item)} aria-pressed={filter===item}>{item}</button>)}</div><label className="search-field"><Icon name="search"/><span className="sr-only">Search assessments</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search assessments..."/></label></div>
     <div className="assessment-list">{visible.map(r=><article className="assessment-row" key={r.id}><div className={"subject-mark "+r.accent}>{r.subject.slice(0,1)}</div><div className="assessment-main"><div className="assessment-title">{r.title}</div><div className="assessment-meta">{r.subject}<span>·</span>{r.group}<span>·</span>{r.updated}</div></div><div className="assessment-responses"><span>{r.responses}</span><small>Activity</small></div><div className={"status-tag "+statusClass(r.status)}><span/>{r.status}</div><span className="row-id">{r.id}</span></article>)}{visible.length===0&&<div className="empty-state"><strong>No matching assessments</strong><span>Try a different search or filter.</span></div>}</div>
     <div className="list-footer"><span>Showing {visible.length} of {records.length} illustrative records</span><span>Preview data · not connected to a database</span></div>
    </section>
    <section className="workflow-section" id="question-bank"><div className="panel-heading compact"><div><div className="section-kicker">A CONNECTED WORKFLOW</div><h2>From first question to useful feedback.</h2></div></div><div className="workflow-grid">
     <article className="workflow-card"><span className="workflow-number">01</span><div className="workflow-icon violet"><Icon name="book"/></div><h3>Author</h3><p>Build structured assessments with clear questions and outcomes.</p><span className="workflow-state">Foundation in progress</span></article>
     <article className="workflow-card"><span className="workflow-number">02</span><div className="workflow-icon blue"><Icon name="layers"/></div><h3>Deliver</h3><p>Give learners a dependable, accessible attempt experience.</p><span className="workflow-state">Planned</span></article>
     <article className="workflow-card"><span className="workflow-number">03</span><div className="workflow-icon amber"><Icon name="check"/></div><h3>Review</h3><p>Keep evaluation transparent, consistent and teacher-led.</p><span className="workflow-state">Planned</span></article>
     <article className="workflow-card"><span className="workflow-number">04</span><div className="workflow-icon green"><Icon name="chart"/></div><h3>Feedback</h3><p>Turn evidence into next steps learners can actually use.</p><span className="workflow-state">Planned</span></article>
    </div></section>
    <section className="insight-strip" id="insights"><div className="insight-mark">i</div><div><strong>Built around trust, not surveillance.</strong><p>No camera monitoring, automated misconduct verdicts or AI-only grading decisions are part of this product direction.</p></div><span className="insight-end">PRODUCT PRINCIPLE</span></section>
    <footer className="page-footer" id="about"><span>ASSESSMENT WORKSPACE <span className="footer-dot">·</span> INTERNAL PRODUCT PREVIEW</span><span>Designed for clarity. Built for accountability.</span></footer>
   </div>
  </main>
 </div>;
}
