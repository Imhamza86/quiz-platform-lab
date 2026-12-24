import Link from "next/link";
import { AssessmentDetail } from "@/components/assessment-detail";
export default async function AssessmentDetailPage({params}:{params:Promise<{id:string}>}){const {id}=await params;return <main className="form-page"><header className="form-topbar"><Link href="/" className="form-brand"><span className="brand-symbol">a<span>.</span></span><span>ASSESSMENT WORKSPACE</span></Link><span className="preview-pill"><span/>Private author preview</span></header><div className="form-content library-content"><AssessmentDetail id={decodeURIComponent(id)}/></div></main>}
