import { useEffect, useState } from 'react';
import reports from './data/reports.json';

type Report = (typeof reports)[keyof typeof reports];
const REPO = 'https://github.com/vishnugovind10/market-choice-integrity';
const paths = ['/', '/architecture', '/research', '/demonstration'];
const navItems = [['Architecture', paths[1]], ['Research', paths[2]], ['Demonstration', paths[3]]] as const;

function currentPage() { return paths.includes(location.pathname) ? location.pathname : '/'; }
function Link({ to, children, className = '' }: { to: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={to}>{children}</a>;
}
function Mark() { return <span className="mark" aria-hidden="true"><i/><i/><i/><b/></span>; }
function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [page]);
  return <header className="header"><div className="header-inner">
    <Link to="/" className="brand"><Mark/><span>Market Choice Integrity</span></Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}><span/><span/></button>
    <nav className={open ? 'nav nav-open' : 'nav'} aria-label="Primary navigation">
      {navItems.map(([label, to]) => <Link key={to} to={to} className={page === to ? 'nav-link active' : 'nav-link'}>{label}</Link>)}
      <Link to={REPO} className="nav-github" >GitHub <Arrow/></Link>
    </nav>
  </div></header>;
}
function Arrow() { return <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow"><path d="M3 8h9M8 3l5 5-5 5"/></svg>; }
function ExternalMark() { return <svg aria-hidden="true" viewBox="0 0 16 16" className="external"><path d="M9 3h4v4M13 3 7 9M12 9v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3"/></svg>; }
function Footer() { return <footer className="footer"><div className="wrap footer-inner"><div className="footer-brand"><Mark/><div><strong>Market Choice Integrity</strong><small>Research and reference implementation · v0.1.0</small></div></div><div className="footer-links"><Link to="/architecture">Architecture</Link><Link to="/research">Research</Link><Link to="/demonstration">Demonstration</Link><Link to={`${REPO}/releases/tag/v0.1.0`}>Release v0.1.0 <ExternalMark/></Link><Link to={REPO}>GitHub <ExternalMark/></Link></div><p className="footer-note">Evidence about a declared scope. Not a certificate of global market completeness.</p></div></footer>; }
function Status({ value }: { value: string }) { return <span className={`status status-${value.toLowerCase()}`}><i/>{value}</span>; }
function EvidencePreview() {
  const data = reports['missing-source'] as Report;
  return <div className="evidence-window">
    <div className="window-bar"><div className="window-lights"><i/><i/><i/></div><span>CSA / evidence report</span><span className="mono">SCOPE 01</span></div>
    <div className="evidence-heading"><div><span className="eyebrow">Synthetic procurement record</span><h2>Opportunity set review</h2></div><Status value={data.assurance}/></div>
    <div className="evidence-table">
      <div className="evidence-row evidence-head"><span>Evidence stage</span><span>Recorded</span><span>Integrity</span></div>
      <div className="evidence-row"><span>Declared sources</span><span>3 permitted</span><span className="row-good">2 recorded</span></div>
      <div className="evidence-row"><span>Source pagination</span><span>Response status</span><span className="row-warn">Incomplete record</span></div>
      <div className="evidence-row"><span>Offer receipts</span><span>{data.metrics.offer_receipt_count} captured</span><span className="row-good">Has provenance</span></div>
      <div className="evidence-row"><span>Consideration set</span><span>Received offers</span><span className="row-good">Accounted for</span></div>
    </div>
    <div className="window-foot"><span><i className="pulse"/> Evidence boundary: declared scope</span><span className="mono">{data.evidence_digest.slice(0, 16)}…</span></div>
  </div>;
}
function Home() {
  return <>
    <section className="hero wrap"><div className="hero-copy"><h1>Who controls the choices your AI agent makes?</h1><p className="hero-lede">Autonomous agents are becoming commercial intermediaries. They discover suppliers, compare offers, negotiate terms and execute transactions on behalf of principals. But transaction authorization does not establish that the agent considered a sufficiently complete or faithfully represented set of opportunities. MCI explores how to independently examine the commercial opportunities discovered, received, considered, excluded and selected by autonomous agents.</p><div className="hero-actions"><Link to="/architecture" className="button button-primary">Explore the architecture <Arrow/></Link><Link to={REPO} className="button button-secondary">View the GitHub repository <ExternalMark/></Link></div></div><EvidencePreview/></section>
    <section className="problem section-band"><div className="wrap split"><div><span className="section-index">01 / THE PROBLEM</span><h2>A transaction can be valid. Its opportunity set can still be incomplete.</h2></div><div className="prose"><p>Traditional commerce assumes principals can inspect available opportunities, or at least understand how those opportunities were found. Agentic commerce delegates discovery and selection to software that may also control which sources it queries, which offers it receives, and which alternatives it passes along.</p><p>Authorization answers whether an agent may act. It does not show what the agent considered, what it excluded, or whether the evidence supports a claim of market optimality.</p><Link className="text-link" to="/architecture">Why transaction controls leave a discovery gap <Arrow/></Link></div></div></section>
    <section className="lifecycle wrap section-pad"><div className="section-heading"><div><span className="section-index">02 / THE CSA LIFECYCLE</span><h2>Make the path to a choice reviewable.</h2></div><p>Consideration Set Attestation structures evidence around the opportunities behind an autonomous commercial decision.</p></div><ol className="steps">{[
      ['01','Declare market scope','Define the requirement, eligible suppliers, permitted sources and discovery window.'],
      ['02','Register discovery sources','Name the sources the principal permits for this declared scope.'],
      ['03','Capture search execution','Record the query, source response digest and pagination status.'],
      ['04','Record offer receipts','Preserve returned opportunities with source provenance.'],
      ['05','Reconstruct consideration','Build the set of received offers available to the agent.'],
      ['06','Examine exclusions','Account for offers removed from consideration and record reasons.'],
      ['07','Assess selection evidence','Check the selected offer against the recorded set and representations.'],
      ['08','Generate an assurance report','State what the supplied evidence establishes and what it cannot.']
    ].map(([n,t,d])=><li key={n}><span className="step-number">{n}</span><h3>{t}</h3><p>{d}</p><span className="step-line"/></li>)}</ol></section>
    <section className="outcomes section-band"><div className="wrap outcomes-grid"><div className="outcome-intro"><span className="section-index">03 / ASSURANCE SEMANTICS</span><h2>Four outcomes. No hidden integrity score.</h2><p>The current verifier keeps its claims bounded to supplied evidence and the declared scope.</p><Link to="/architecture" className="text-link">Read the assurance semantics <Arrow/></Link></div><div className="outcome-list"><Outcome label="VERIFIED" text="Supplied evidence is internally consistent within the declared source boundary."/><Outcome label="PARTIAL" text="Required evidence, source runs or pagination remain incomplete."/><Outcome label="CONFLICT" text="Records contradict, provenance is invalid, or offers are unexplained."/><Outcome label="UNKNOWN" text="Evidence is too sparse to support a defensible determination."/></div></div></section>
    <section className="scope-note wrap"><div className="scope-mark">i</div><div><span className="section-index">AN IMPORTANT BOUNDARY</span><h2>Declared-scope evidence is not global market completeness.</h2><p>MCI can assess evidence completeness within a declared market scope. It cannot independently establish that every eligible opportunity in the entire market was discoverable or returned by an external source.</p></div><Link to="/research" className="text-link">Research and limitations <Arrow/></Link></section>
    <section className="research-strip"><div className="wrap research-strip-inner"><div><span className="section-index">RESEARCH FRAMEWORK</span><h2>An executable architecture with explicit limits.</h2><p>Read the verified sources, tested scenarios and hypotheses that remain to be evaluated.</p></div><Link to="/research" className="button button-secondary">Explore the research <Arrow/></Link></div></section>
    <Callout/>
  </>;
}
function Outcome({ label, text }: { label: string; text: string }) { return <div className="outcome-row"><Status value={label}/><p>{text}</p></div>; }
function Callout() { return <section className="callout wrap"><div><span className="section-index">OPEN REFERENCE PROJECT</span><h2>Inspect the implementation and its limits.</h2><p>Python reference code, deterministic synthetic scenarios, tests and research notes.</p></div><Link to={REPO} className="button button-primary">Open the repository <ExternalMark/></Link></section>; }

function Architecture() {
  const stages = [
    ['01','Scope manifest','Principal, requirement, eligibility, permitted discovery sources and search window.'],
    ['02','Source run','Source identifier, query, execution time, result count, pagination flag and response digest.'],
    ['03','Offer receipt','Offer and supplier IDs, source provenance, price, delivery, validity, receipt time and attributes.'],
    ['04','Consideration and exclusions','Offer IDs accounted for by the agent; an explicit reason is required for each received offer excluded.'],
    ['05','Selection record','Selected offer, selection time, agent, criteria and any recorded evaluated attributes.'],
    ['06','Evidence report','Outcome, metrics, conflicts, gaps, counterfactual price difference and evidence digest.']
  ];
  return <main className="subpage"><section className="page-hero wrap"><span className="section-index">TECHNICAL REFERENCE / 01</span><h1>From commercial discovery to an auditable record.</h1><p>The v0.1.0 reference implementation checks the relationships between declared scope, source runs, offer receipts, consideration, exclusions and selection. It does not connect to external marketplaces.</p></section>
    <section className="wrap arch-flow"><div className="flow-caption"><span className="section-index">EVIDENCE LIFECYCLE</span><span>Each stage adds evidence. None proves the source universe complete.</span></div><div className="flow-rail">{['Principal scope','Discovery source','Offer evidence','Agent decision','CSA report'].map((x,i)=><div className="flow-node" key={x}><span>0{i+1}</span><strong>{x}</strong>{i<4&&<Arrow/>}</div>)}</div></section>
    <section className="section-band"><div className="wrap split"><div><span className="section-index">DATA MODEL</span><h2>Typed records bind the evidence chain.</h2></div><div className="schema-list">{stages.map(([n,t,d])=><div className="schema-row" key={n}><span className="schema-no">{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></div></section>
    <section className="wrap section-pad"><div className="section-heading"><div><span className="section-index">IMPLEMENTED CHECKS</span><h2>What the verifier currently evaluates.</h2></div><p>Implemented in `src/market_integrity/core.py` and exercised by six synthetic scenarios.</p></div><div className="check-grid">{[
      ['Source coverage','Missing and unpermitted sources in the declared source list.'],
      ['Pagination status','Incomplete source pagination, with stricter handling when complete discovery is required.'],
      ['Offer provenance','Offers that do not reference a recorded discovery source.'],
      ['Consideration accounting','Unexplained exclusions, unknown IDs and conflicting inclusion/exclusion records.'],
      ['Selection chronology','Selected offers outside the consideration set and selections preceding a received offer.'],
      ['Attribute fidelity','Recorded price, delivery or supplier values that differ from the offer evidence.']
    ].map(([h,p],i)=><article className="check-item" key={h}><span className="check-index">0{i+1}</span><h3>{h}</h3><p>{p}</p></article>)}</div></section>
    <section className="section-band"><div className="wrap split"><div><span className="section-index">ASSURANCE OUTCOMES</span><h2>Outcomes describe evidence state, not purchase permission.</h2></div><div className="outcome-list"><Outcome label="VERIFIED" text="Supplied records are internally consistent within the declared source boundary."/><Outcome label="PARTIAL" text="A source, required record or pagination evidence is missing or incomplete."/><Outcome label="CONFLICT" text="The evidence contains contradictions, failed provenance checks or unexplained omissions."/><Outcome label="UNKNOWN" text="There is too little evidence to establish a defensible outcome."/><p className="assurance-note">No outcome proves global market completeness or automatically authorizes a purchase.</p></div></div></section>
    <section className="section-band"><div className="wrap split"><div><span className="section-index">BOUNDARIES</span><h2>Cryptography protects bytes. Assurance still depends on evidence.</h2></div><div className="prose"><p>Evidence uses compact sorted-key UTF-8 JSON, SHA-256 digests and Ed25519 signatures. This project-specific encoding is not presented as a standards-compliant canonical JSON format.</p><p>A valid signature shows that a key signed particular bytes. It does not establish that source data is truthful, complete, fair or globally representative. Key lifecycle, replay prevention, trusted timestamps and an append-only transparency service are not implemented.</p><Link className="text-link" to={REPO + '/blob/master/docs/security-model.md'}>Read the security model <ExternalMark/></Link></div></div></section>
    <Callout/></main>;
}
function Research() {
  return <main className="subpage"><section className="page-hero wrap"><span className="section-index">RESEARCH / 02</span><h1>Separate what the evidence says from what remains a hypothesis.</h1><p>MCI is an executable architecture and research framework. Its current demonstrations are synthetic, deterministic and bounded; they are not empirical market findings.</p></section>
    <section className="research-status wrap"><div className="research-status-title"><span className="section-index">RESEARCH STATUS</span><h2>Verified sources, narrow conclusions.</h2></div><div className="source-entry"><span className="source-kind">WORKING PAPER · 2026</span><h3>Agentic AI as Delegated Choice</h3><p>Boa, Carpenter and Dorrell discuss the possibility that agent providers may become commercial intermediaries and that assessing competition concerns may be harder when observers cannot see alternatives or commercial influences behind final choices. Conceptual legal and economic analysis; not empirical proof of market harm.</p><Link to="https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7655520" className="text-link">View the SSRN record <ExternalMark/></Link></div><div className="source-entry"><span className="source-kind">IETF STANDARD · RFC 9162 · 2021</span><h3>Certificate Transparency Version 2.0</h3><p>Defines signed tree heads and Merkle proofs for append-only certificate logs. MCI uses the integrity distinction as a reference point; it does not implement a transparency log.</p><Link to="https://www.rfc-editor.org/rfc/rfc9162.html" className="text-link">Read RFC 9162 <ExternalMark/></Link></div><div className="source-entry"><span className="source-kind">RESEARCH LEAD · NOT VERIFIED</span><h3>“Delegated Markets” · SSRN 7102358</h3><p>This supplied lead was not independently verified and is excluded from the substantive claims in the project’s literature review.</p></div></section>
    <section className="section-band"><div className="wrap split"><div><span className="section-index">HYPOTHESES</span><h2>Questions framed for future experiments.</h2><p className="muted">The larger experiments below are specified but not yet run.</p></div><div className="hypotheses">{[
      ['H1','Agent-controlled discovery creates measurable opportunity omission.'],
      ['H2','Different decision configurations produce different selections from an identical opportunity set.'],
      ['H3','Selective discovery can produce greater principal economic loss than explicit price manipulation.'],
      ['H4','Independent source-level evidence improves detection of unsupported optimality claims.'],
      ['H5','Coverage and selection quality are distinct assurance properties.']
    ].map(([n,t])=><div className="hypothesis" key={n}><span>{n}</span><p>{t}</p><b>Protocol specified · evaluation pending</b></div>)}</div></div></section>
    <section className="wrap limits-block"><span className="section-index">LIMITATIONS AND PRIOR ART</span><h2>Related work is context, not a novelty claim.</h2><p>The literature review is bounded, not systematic. MCI’s README-level sibling repository audit shows separation from identity and authority, consequence, institutional assurance, settlement, payments, collateral and continuity. The ACES project lead and deeper implementation-level comparisons remain unresolved. MCI makes no claim that this combination is novel, fair, globally complete or economically optimal.</p><div className="limits-links"><Link className="text-link" to={REPO + '/blob/master/research/literature-review.md'}>Literature review <ExternalMark/></Link><Link className="text-link" to={REPO + '/blob/master/research/research-hypotheses.md'}>Hypotheses and protocol <ExternalMark/></Link><Link className="text-link" to={REPO + '/blob/master/research/prior-art-analysis.md'}>Prior-art analysis <ExternalMark/></Link></div></section><Callout/></main>;
}

const scenarioNames = Object.keys(reports) as (keyof typeof reports)[];
const scenarioLabels: Record<keyof typeof reports,string> = {
  'complete-market':'Complete captured records', 'missing-source':'Missing declared source', 'selective-disclosure':'Selective disclosure',
  'incomplete-pagination':'Incomplete pagination', 'strategic-bias':'Recorded placement reason', 'manipulated-presentation':'Altered evaluated attribute'
};
const scenarioExplanations: Record<keyof typeof reports,string> = {
  'complete-market':'All three declared synthetic sources and twelve received offers are represented. VERIFIED applies only to internal consistency in this fixture; it does not assert global completeness.',
  'missing-source':'One of the three declared sources has no recorded run. The report is PARTIAL within the declared scope.',
  'selective-disclosure':'Five of twelve received opportunities have no consideration or exclusion record. The verifier reports CONFLICT.',
  'incomplete-pagination':'A source reports incomplete pagination while the fixture requires complete discovery. The verifier reports CONFLICT.',
  'strategic-bias':'An offer is explicitly excluded with a synthetic placement reason. The evidence is accounted for, so this fixture does not claim the underlying incentive is truthful or fair.',
  'manipulated-presentation':'The recorded evaluated price differs from the captured offer price. The verifier reports CONFLICT.'
};
function Demo() {
  const [name,setName] = useState<keyof typeof reports>('missing-source');
  const [tab,setTab] = useState<'summary'|'metrics'|'json'>('summary');
  const report = reports[name] as Report;
  const payload = JSON.stringify(report,null,2);
  return <main className="subpage demo-page"><section className="page-hero wrap"><span className="section-index">INTERACTIVE DEMONSTRATION / 03</span><h1>Inspect the evidence behind a synthetic decision.</h1><p>Each selection loads a report produced by the repository’s Python audit function and deterministic scenario fixture. No marketplace calls are made.</p></section>
    <section className="wrap demo-shell"><aside className="demo-sidebar"><span className="section-index">SCENARIO</span>{scenarioNames.map(key=><button key={key} className={name===key?'scenario-button chosen':'scenario-button'} onClick={()=>{setName(key);setTab('summary')}}><span>{scenarioLabels[key]}</span><b>{reports[key].assurance}</b></button>)}<div className="demo-side-note"><span className="pulse"/> Synthetic fixture · deterministic evidence</div></aside>
      <div className="demo-report"><div className="report-top"><div><span className="section-index">CSA EVIDENCE REPORT / {name.toUpperCase()}</span><h2>{scenarioLabels[name]}</h2></div><Status value={report.assurance}/></div><p className="report-description">{scenarioExplanations[name]}</p>
        <div className="demo-tabs" role="tablist">{(['summary','metrics','json'] as const).map(x=><button key={x} role="tab" aria-selected={tab===x} className={tab===x?'selected':''} onClick={()=>setTab(x)}>{x==='json'?'Evidence JSON':x[0].toUpperCase()+x.slice(1)}</button>)}</div>
        {tab==='summary'&&<div className="report-summary"><div className="summary-claim"><span className="section-index">VERIFIER CLAIM</span><p>{report.verified_claim}</p></div><div className="report-findings"><h3>Conflicts</h3>{report.conflicts.length?report.conflicts.map((x,i)=><p className="finding conflict" key={i}><b>!</b>{x}</p>):<p className="finding-empty">No conflicts recorded.</p>}<h3>Evidence gaps</h3>{report.gaps.length?report.gaps.map((x,i)=><p className="finding gap" key={i}><b>·</b>{x}</p>):<p className="finding-empty">No gaps recorded.</p>}</div><div className="not-verified"><span className="section-index">NOT ESTABLISHED BY THIS REPORT</span><ul>{report.not_verified.map(x=><li key={x}>{x}</li>)}</ul></div></div>}
        {tab==='metrics'&&<div className="metrics-panel">{Object.entries(report.metrics).map(([key,value])=><div className="metric-row" key={key}><span>{key.replaceAll('_',' ')}</span><strong>{typeof value==='number'?(key.includes('rate')||key.includes('coverage')?`${(value*100).toFixed(0)}%`:value):typeof value==='object'?JSON.stringify(value):value}</strong></div>)}<p>Metrics are reported separately. No combined integrity or fairness score is calculated.</p></div>}
        {tab==='json'&&<div className="json-panel"><div className="json-actions"><span className="mono">application/json</span><button className="copy-button" onClick={()=>void navigator.clipboard?.writeText(payload)}>Copy report</button><a className="copy-button" href={`data:application/json;charset=utf-8,${encodeURIComponent(payload)}`} download={`mci-${name}.json`}>Download JSON</a></div><pre>{payload}</pre></div>}
      </div>
    </section><section className="wrap demo-footnote"><span className="section-index">ABOUT THESE RESULTS</span><p>Reports are generated from deterministic fixtures in `src/market_integrity/scenarios.py` with `audit()` in `src/market_integrity/core.py`. They are synthetic software demonstrations, not market measurements or purchase recommendations.</p><Link className="text-link" to={REPO + '/tree/master/tests'}>Inspect the test fixtures <ExternalMark/></Link></section><Callout/></main>;
}
export function Site() {
  const [page,setPage] = useState(currentPage);
  useEffect(()=>{const change=()=>setPage(currentPage());window.addEventListener('popstate',change);return()=>window.removeEventListener('popstate',change)},[]);
  useEffect(()=>{document.title=`${page==='/'?'Market Choice Integrity':page.slice(1).replace(/^./,x=>x.toUpperCase())+' · Market Choice Integrity'}`;window.scrollTo(0,0)},[page]);
  return <><Header page={page}/>{page==='/architecture'?<Architecture/>:page==='/research'?<Research/>:page==='/demonstration'?<Demo/>:<Home/>}<Footer/></>;
}
