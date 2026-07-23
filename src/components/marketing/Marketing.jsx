import {ArrowUpRight,Check,ChevronRight} from "lucide-react";
import Link from "next/link";
import {phases,projects,services,signals} from "../../data/fixtures";
import NodeCloudScene from "../node-cloud/NodeCloudScene";
import Brand from "../shared/Brand";
import LegacyHashBridge from "./LegacyHashBridge";
import MarketingHeader from "./MarketingHeader";

const IconArrow=()=> <ArrowUpRight size={17}/>;

function DashboardMini(){return <div className="dash-mini"><div className="mini-top"><span>CLIENT WORKSPACE</span><b>Overview</b><i>EP</i></div><div className="mini-stats"><div><span>Active projects</span><b>3</b></div><div><span>Open tasks</span><b>7</b></div><div><span>Next milestone</span><b>Jul 29</b></div></div><div className="mini-main"><div><h4>Project status</h4>{projects.map(p=><p key={p.name}><span>{p.name}</span><i><b style={{width:`${p.progress}%`}}/></i><em>{p.progress}%</em></p>)}</div><div><h4>Recent activity</h4><p>Forecast model updated</p><p>Scope change approved</p><p>Dashboard review completed</p></div></div></div>}

export default function Marketing(){return <><LegacyHashBridge/><MarketingHeader/><main>
  <section className="hero" id="top"><div className="hero-copy"><h1 className="hero-headline">Turn complexity<br/>into clarity<span>.</span></h1><p>Finance, data, technology, and operations consulting that connects your information, clarifies your options, and moves your business forward.</p><div className="actions"><Link className="button" href="/login?request=1">Request work <IconArrow/></Link><a href="#approach">Explore our approach <ChevronRight size={18}/></a></div></div><NodeCloudScene/></section>
  <section className="service-band" id="services"><div className="band-title"><h2>Built to make<br/>complexity useful.</h2><p>Focused expertise, brought in exactly when the work demands it.</p></div><div className="service-rail">{services.map((s)=><article key={s.title}><span>{s.n}</span><h3>{s.title}</h3><p>{s.copy}</p><IconArrow/></article>)}</div></section>
  <section className="signals"><div><h2>You may need us<br/>when<span>...</span></h2><p>The signal is usually there before the request is.</p></div><div className="signal-list">{signals.map((s,i)=><div key={s}><b>+{String(i+1).padStart(2,"0")}</b><p>{s}</p></div>)}</div></section>
  <section className="approach" id="approach"><div className="section-heading"><h2>A clear path from<br/>question to outcome.</h2><p>Every engagement moves through one visible workflow. Scope, pricing, decisions, and delivery stay connected from the first request.</p></div><div className="phase-rail">{phases.map((p,i)=><article key={p}><b>{String(i+1).padStart(2,"0")}</b><span>{p}</span><p>{["Tell us what needs to change.","Learn the context and constraints.","Align on success and ownership.","Find causes and opportunities.","Shape the practical solution.","Configure, automate, integrate.","Test, verify, and transfer trust.","Hand off with a path forward."][i]}</p></article>)}</div></section>
  <section className="portal-preview" id="portal"><div className="portal-copy"><h2>One workspace.<br/>No status chase.</h2><p>Request work, shape scope, approve pricing, sign, and stay close to every milestone and decision.</p><ul>{["Project health and milestones","Tasks, owners, and due dates","Scope and pricing approvals","Contracts and deliverables","Executive dashboards and updates"].map(x=><li key={x}><Check/> {x}</li>)}</ul><Link className="outline-light" href="/login">Access client portal <IconArrow/></Link></div><DashboardMini/></section>
  <section className="final-cta"><h2>Let’s make the next<br/>decision clearer<span>.</span></h2><div><p>Whether you have a roadmap or only a strong sense that something needs to change, we’ll help you see the path forward.</p><Link className="button white" href="/login?request=1">Request work <IconArrow/></Link></div></section>
  </main><footer><Brand/><p>Decisions, clearly.</p><span>© 2026 Advanced Predictive Data, LLC</span></footer></>}
