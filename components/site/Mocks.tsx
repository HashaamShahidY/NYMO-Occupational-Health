// NYMO Occupational Health: interactive product screens with made-up employees and companies.
// Behaviour lives in lib/site/behaviour.js (each block is found by its data-attribute).
// Brief rules for screens: a manager or employer never sees a diagnosis, notes or test results. Employers see dates,
// status, agreed outcomes and agreed reports. Status is always written in words, with an icon where it is overdue.
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { IconName } from "@/components/core/icons";
import { HUB, type MockName } from "@/lib/site/content";

const PROVIDER = "Calder Occupational Health";
const DR = "Dr H. Osei";
const NURSE = "T. Reyes, nurse";
const WHO = "Marcus Bell";
const CLIENTS = ["Larkfield Foods", "Harrowby Council", "Denholm Hospital"];
const css = (o: Record<string, string | number>) => o as CSSProperties;

const Bar = ({ app, meta }: { app: string; meta: string }) => (
  <div className="scr-bar">
    <span className="app"><i aria-hidden="true">N</i>{app}</span>
    <span className="meta">{meta}</span>
  </div>
);
type Tone = "ok" | "warn" | "info" | "grey";
const Pill = ({ tone, children }: { tone: Tone; children: ReactNode }) => <span className={`pill pill-${tone}`}>{children}</span>;

/** Tabs: buttons and panels are paired by position (behaviour: data-tabset) */
const TabBar = ({ id, label, items }: { id: string; label: string; items: string[] }) => (
  <div className="seg" role="tablist" aria-label={label}>
    {items.map((t, i) => <button key={t} type="button" role="tab" id={`${id}-t${i}`} aria-controls={`${id}-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}>{t}</button>)}
  </div>
);
const Panel = ({ id, i, children }: { id: string; i: number; children: ReactNode }) => (
  <div role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== 0}>{children}</div>
);
/** Filter buttons (behaviour: data-filter on the screen, data-s on each row) */
const Filter = ({ items }: { items: [string, string][] }) => (
  <div className="seg" role="group" aria-label="Show">{items.map(([f, t], i) => <button key={f} type="button" data-f={f} aria-pressed={i === 0}>{t}</button>)}</div>
);
/** A line that can be ticked (behaviour: data-tick) */
const Tick = ({ on = false, children }: { on?: boolean; children: ReactNode }) => (
  <button type="button" className="tick-row" data-tick="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><span>{children}</span></button>
);
/** A button with its confirmation beside it (behaviour: data-do) */
const Do = ({ say, icon, ghost = false, children }: { say: string; icon: IconName; ghost?: boolean; children: ReactNode }) => (
  <div className="scr-foot"><button type="button" className={`mini-btn${ghost ? " ghost" : ""}`} data-do={say}><Icon name={icon} /><span>{children}</span></button><p className="done-msg" role="status" hidden><Icon name="check" /><span></span></p></div>
);

/** Due and overdue: words, colour and an icon (brief: "not colour alone") */
const Due = ({ late, children }: { late?: boolean; children: ReactNode }) => <span className={`pill pill-${late ? "warn" : "info"}`}>{late ? <Icon name="alert" /> : <Icon name="calendar" />}{children}</span>;

/* ---------------- 1. Two-sided view: the signature part ----------------
   The clinician's full record on the left, the employer's limited view on the right, joined by consent.
   Used in the hero and on the portal and security pages (behaviour: data-two). */
const FULL: [IconName, string, string][] = [
  ["mail", "Referral and questions", "8 May"], ["pen", "Assessment notes", "12 May"], ["record", "Health history", "12 May"], ["pulse", "Test results", "12 May"],
];
export function TwoSided() {
  return (
    <div className="two" data-two="" data-agreed="true" role="group" aria-label="Two-sided view: the clinician’s record and the employer’s view, joined by consent">
      <div className="two-clin">
        <p className="two-h"><Icon name="lock" />Clinician’s full record</p>
        <p className="two-n"><b>{WHO}</b><small>Team leader, {CLIENTS[0]}</small></p>
        <ul>{FULL.map(([ic, t, d]) => <li key={t}><Icon name={ic} /><span>{t}</span><small>{d}</small></li>)}
          <li className="two-out"><Icon name="doc" /><span>Report for the manager</span><small data-two-text={JSON.stringify(["Held", "Agreed"])}>Agreed</small></li></ul>
      </div>
      <div className="two-mid">
        <span className="two-node" aria-hidden="true"><Icon name="check" className="i-on" /><Icon name="lock" className="i-off" /></span>
        <b>Consent</b>
        <p aria-live="polite" data-two-text={JSON.stringify(["Waiting for Marcus to agree", "Marcus agreed on 14 May"])}>Marcus agreed on 14 May</p>
        <button type="button" data-two-toggle="" data-two-text={JSON.stringify(["Record consent", "Withdraw consent"])}>Withdraw consent</button>
      </div>
      <div className="two-emp">
        <p className="two-h"><Icon name="clinic" />What the employer sees</p>
        <p className="two-n"><b>{WHO}</b><small>For P. Nair, manager</small></p>
        <dl>
          <div><dt>Appointment</dt><dd>Attended, 12 May</dd></div>
          <div data-two-gate=""><dt>Outcome</dt><dd data-two-text={JSON.stringify(["Not shared", "Fit with adjustments"])}>Fit with adjustments</dd></div>
          <div data-two-gate=""><dt>Report</dt><dd data-two-text={JSON.stringify(["Held until Marcus agrees", "Ready to read"])}>Ready to read</dd></div>
          <div><dt>Next review</dt><dd>9 June</dd></div>
        </dl>
        <p className="two-note"><Icon name="lock" />Notes, history and results are never shown.</p>
      </div>
    </div>
  );
}

/* ---------------- 2. Connected platform: five people around one provider system ---------------- */
const HUB_AT: [number, number][] = [[50, 11], [83, 38], [72, 86], [28, 86], [17, 38]];
export function PlatformHub() {
  return (
    <div className="plat" data-hub="">
      <svg className="plat-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {HUB_AT.map(([x, y], i) => { const [a, b] = HUB_AT[(i + 1) % HUB_AT.length]; return <path key={`r${i}`} className="ring" d={`M${x} ${y} L${a} ${b}`} />; })}
        {HUB_AT.map(([x, y], i) => <path key={i} data-wire={i} className={i === 0 ? "on" : undefined} d={`M${x} ${y} L50 50`} />)}
      </svg>
      {HUB.map((h, i) => <button key={h.id} type="button" className="plat-node" style={css({ "--x": `${HUB_AT[i][0]}%`, "--y": `${HUB_AT[i][1]}%` })} data-node={i} data-line={h.line} aria-pressed={i === 0}><span className="ic"><Icon name={h.icon} /></span>{h.t}</button>)}
      <div className="plat-core">
        <span className="plat-tag">One provider system</span><b>{PROVIDER}</b>
        <p aria-live="polite" data-hub-line="">{HUB[0].line}</p>
      </div>
    </div>
  );
}

/* ---------------- 3. Today, across every client ---------------- */
const DASH: [string, [string, string, string][]][] = [
  ["Appointments", [["09:20", CLIENTS[0], "Management referral, video"], ["10:00", CLIENTS[1], "Fitness for work, room 2"], ["11:10", CLIENTS[2], "New starter call, phone"], ["13:30", CLIENTS[0], "Workplace clinic, six people"]]],
  ["To triage", [["Today", CLIENTS[1], "Referral, two questions"], ["Today", CLIENTS[2], "Four new starter requests"], ["Yesterday", CLIENTS[0], "Referral, one detail missing"]]],
  ["Reports to approve", [["Today", CLIENTS[0], `Draft ready for ${DR}`], ["Today", CLIENTS[1], "Held, employee to read first"]]],
  ["Recalls overdue", [["6 days late", CLIENTS[0], "Hearing check, night shift"]]],
];
export function Dashboard() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Today" meta={PROVIDER} />
      <div className="scr-body">
        <div className="dash-tiles" role="tablist" aria-label="Show">{DASH.map(([l, r], i) => <button key={l} type="button" role="tab" id={`ds-t${i}`} aria-controls={`ds-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1}><b>{r.length}</b><span>{l}</span></button>)}</div>
        {DASH.map(([l, r], i) => <Panel key={l} id="ds" i={i}><table className="tbl"><caption className="sr">{l}</caption><thead className="sr"><tr><th scope="col">When</th><th scope="col">Client</th><th scope="col">What</th></tr></thead><tbody>{r.map((c) => <tr key={c.join()}><td>{c[0]}</td><td><b>{c[1]}</b></td><td>{c[2]}</td></tr>)}</tbody></table></Panel>)}
        <p className="redact-note">Made-up companies.</p>
      </div>
    </div>
  );
}

/* ---------------- 4. Client setup: choose a client, see its own services, prices and contacts ---------------- */
const SETUPS: { n: string; k: string; form: string; svc: string; price: string; who: string; bill: string }[] = [
  { n: CLIENTS[0], k: "Factory, three sites", form: "Referral form with shift pattern", svc: "Referrals, hearing and skin checks, fitness for work", price: "£165 a referral, £720 a clinic day", who: "HR lead and three site managers", bill: "Monthly, purchase order 4471" },
  { n: CLIENTS[1], k: "Council, twelve departments", form: "Referral form with department code", svc: "Referrals, night worker checks, case reviews", price: "£150 a referral, fixed fee for reviews", who: "HR team and department managers", bill: "Quarterly, one invoice a department" },
  { n: CLIENTS[2], k: "Hospital, two sites", form: "New starter request with ward", svc: "Pre-placement checks, referrals, skin checks", price: "£38 a questionnaire, £160 a referral", who: "Recruitment team and ward managers", bill: "Monthly, by cost centre" },
];
export function ClientsScreen() {
  const S = SETUPS[0];
  const out = ({ form, svc, price, who, bill }: (typeof SETUPS)[number]) => JSON.stringify({ form, svc, price, who, bill });
  return (
    <div className="screen" data-pick="">
      <Bar app="Client setup" meta={PROVIDER} />
      <div className="scr-body">
        <div className="picks" role="group" aria-label="Client">{SETUPS.map((c, i) => <button key={c.n} type="button" data-pick-btn={out(c)} aria-pressed={i === 0}><b>{c.n}</b><small>{c.k}</small></button>)}</div>
        <dl className="kv rows" aria-live="polite">
          <div><dt>Form</dt><dd data-out="form">{S.form}</dd></div><div><dt>Services</dt><dd data-out="svc">{S.svc}</dd></div>
          <div><dt>Prices</dt><dd data-out="price">{S.price}</dd></div><div><dt>Portal users</dt><dd data-out="who">{S.who}</dd></div><div><dt>Invoices</dt><dd data-out="bill">{S.bill}</dd></div>
        </dl>
        <p className="redact-note">Made-up companies and prices.</p>
      </div>
    </div>
  );
}

/* ---------------- 5. Cases ---------------- */
const CASES: [string, string, string, Tone, string, string][] = [
  [WHO, "Review on 9 June", "On track", "ok", "o", CLIENTS[0]], ["Ruth Pearson", "Waiting for a GP letter", "Waiting", "info", "w", CLIENTS[1]],
  ["Imran Shah", "Report ready to approve", "Action today", "warn", "a", CLIENTS[0]], ["Joan Whitfield", "Wants to read the report first", "Waiting", "info", "w", CLIENTS[2]], ["Lewis Carter", "Adjustments in place", "Closed", "grey", "c", CLIENTS[1]],
];
export function CasesScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Cases" meta="All clients" />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["a", "Action today"], ["w", "Waiting"], ["c", "Closed"]]} />
        <ul className="rv">{CASES.map(([n, w, s, tone, f, c]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b><small>{c}</small></span><span className="rv-w">{w}</span><Pill tone={tone}>{s}</Pill></li>)}</ul>
        <p className="redact-note">Made-up employees and companies.</p>
      </div>
    </div>
  );
}
export function CaseScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Case 2087" meta={`${WHO}, ${CLIENTS[0]}`} />
      <div className="scr-body">
        <TabBar id="cs" label="Case" items={["Actions", "Timeline", "Sharing"]} />
        <Panel id="cs" i={0}>
          <div className="tick-list" data-consent=""><p className="as-h"><span className="scr-title">Next actions</span><span className="pill pill-info" data-count="">3 of 5 recorded</span></p>
            <Tick on>Appointment attended<small>{NURSE}, 12 May</small></Tick><Tick on>Report approved<small>{DR}, 14 May</small></Tick><Tick on>Agreed report shared<small>14 May, after Marcus read it</small></Tick><Tick>Check that adjustments are in place<small>P. Nair, by 28 May</small></Tick><Tick>Review call<small>{NURSE}, 9 June</small></Tick></div>
        </Panel>
        <Panel id="cs" i={1}><ol className="tl"><li className="done"><span>Referral received<small>8 May, three questions</small></span></li><li className="done"><span>Assessed by phone<small>12 May, {NURSE}</small></span></li><li className="done"><span>Consent recorded<small>14 May, report read first</small></span></li><li className="now"><span>Review<small>Planned for 9 June</small></span></li></ol></Panel>
        <Panel id="cs" i={2}><dl className="kv rows"><div><dt>Shared</dt><dd>Outcome, advice on adjustments, review date</dd></div><div><dt>Not shared</dt><dd>Assessment notes, history and results</dd></div><div><dt>Agreed by</dt><dd>{WHO}, 14 May at 10:12</dd></div></dl></Panel>
        <p className="redact-note">Made-up employee and company.</p>
      </div>
    </div>
  );
}

/* ---------------- 6. Referral: each question has its answer; progress; consent ---------------- */
type Step = [title: string, when: string];
function Trail({ steps, at, cta }: { steps: Step[]; at: number; cta: string }) {
  return (
    <div data-trail="">
      <ol className="tl">{steps.map(([t, w], i) => <li key={t} className={i < at ? "done" : i === at ? "now" : undefined}><span>{t}<small>{w}</small></span></li>)}</ol>
      <div className="scr-foot"><button type="button" className="mini-btn" data-trail-next=""><span>{cta}</span><Icon name="arrow" /></button><span className="scr-sub" aria-live="polite" data-trail-live="">Step {at + 1} of {steps.length}</span></div>
    </div>
  );
}
const ASKS: { q: string; short: string; a: string }[] = [
  { short: "Question 1", q: "Is Marcus fit to carry on in the current role?", a: "Yes, with two adjustments for the next six weeks." },
  { short: "Question 2", q: "What support would help at work?", a: "A later start on Mondays, and a short break every two hours." },
  { short: "Question 3", q: "When should we look at this again?", a: "At a review call on 9 June. We will book it with Marcus." },
];
export function ReferralScreen() {
  return (
    <div className="screen" data-pick="">
      <Bar app="Management referral" meta={`${CLIENTS[0]}, 8 May`} />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">The manager’s questions</div><Pill tone="ok">All answered</Pill></div>
        <div className="picks" role="group" aria-label="Question">{ASKS.map((x, i) => <button key={x.short} type="button" data-pick-btn={JSON.stringify({ q: x.q, a: x.a })} aria-pressed={i === 0}><b>{x.short}</b><small>Answered</small></button>)}</div>
        <div className="qa" aria-live="polite"><p className="qa-q"><small>P. Nair, manager, asked</small><b data-out="q">{ASKS[0].q}</b></p><p className="qa-a"><small>{NURSE}, advised</small><b data-out="a">{ASKS[0].a}</b></p></div>
        <p className="redact-note">Made-up employee. Marcus read this report before it was shared.</p>
      </div>
    </div>
  );
}
export function ReferralTrail() {
  return (
    <div className="screen">
      <Bar app="Referral progress" meta="Seen by the manager" />
      <div className="scr-body"><Trail at={2} cta="Move to the next step" steps={[["Referral sent", "8 May"], ["Appointment booked", "12 May, 10:20"], ["Appointment attended", "12 May"], ["Employee to read the report", "No action for you"], ["Report shared", "Once the employee agrees"], ["Review", "9 June"]]} /></div>
    </div>
  );
}
export function ConsentScreen() {
  return (
    <div className="screen" data-hold="">
      <Bar app="Consent" meta={`${WHO}, ${CLIENTS[0]}`} />
      <div className="scr-body">
        <div className="tick-list" data-consent=""><p className="as-h"><span className="scr-title">Marcus agrees to share</span><span className="pill pill-info" data-count="">3 of 4 recorded</span></p>
          <Tick on>Fitness for the role</Tick><Tick on>Advice on adjustments</Tick><Tick on>The date of the next review</Tick><Tick>Letter to the GP</Tick></div>
        <div className="hold"><div><small>Wants to see the report first</small><b>Yes, sent to Marcus on 13 May</b></div><span className="pill pill-warn" data-hold-pill="" aria-live="polite"><Icon name="lock" /><span>Report held</span></span></div>
        <div className="scr-foot"><button type="button" className="mini-btn" data-hold-btn=""><Icon name="check" /><span>Marcus has read it and agrees</span></button><span className="scr-sub" data-hold-msg="">The manager cannot see it yet.</span></div>
        <p className="redact-note">Made-up employee. Notes, history and results are never on this list.</p>
      </div>
    </div>
  );
}

/* ---------------- 7. Pre-placement: triage and progress (always after a job offer) ---------------- */
const TRIAGE: [string, string, string, Tone, string, string][] = [
  ["Amara Lewis", "Starts 2 June", "Ready to confirm", "ok", "r", "Ward clerk"], ["Daniel Price", "Starts 2 June", "Needs a clinician", "warn", "n", "Night porter"],
  ["Sofia Marin", "Starts 9 June", "Ready to confirm", "ok", "r", "Physiotherapist"], ["Owen Hughes", "Starts 9 June", "Not completed yet", "grey", "p", "Driver"], ["Grace Holt", "Starts 16 June", "Needs a clinician", "warn", "n", "Kitchen assistant"],
];
export function TriageScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="New starter checks" meta={`${CLIENTS[2]}, offers accepted`} />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["n", "Needs a clinician"], ["r", "Ready"], ["p", "Not completed"]]} />
        <ul className="rv">{TRIAGE.map(([n, w, s, tone, f, r]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b><small>{r}</small></span><span className="rv-w">{w}</span><Pill tone={tone}>{s}</Pill></li>)}</ul>
        <Do say="Two phone appointments offered for tomorrow." icon="phone">Offer calls to the flagged starters</Do>
        <p className="redact-note">Made-up new starters. The hospital sees progress and outcomes, not answers.</p>
      </div>
    </div>
  );
}
export function QuestionnaireScreen() {
  return (
    <div className="screen">
      <Bar app="New starter check" meta={`Daniel Price, ${CLIENTS[2]}`} />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Night porter, starts 2 June</div><Pill tone="ok">Offer accepted</Pill></div>
        <Trail at={3} cta="Move to the next step" steps={[["Job offer confirmed by the employer", "6 May"], ["Questionnaire sent", "6 May, by text and email"], ["Completed on a phone", "7 May"], ["Read by a nurse", "One answer needs a conversation"], ["Phone appointment", "Booked for 9 May"], ["Outcome shared", "Fit for the role, with adjustments"]]} />
      </div>
    </div>
  );
}

/* ---------------- 8. Health surveillance: recalls and periods ---------------- */
const RECALLS: { n: string; k: string; d: string; s: string; f: string; tone: "late" | "due" | "rev" | "ok" }[] = [
  { n: "Hearing", k: "12 workers, Mill Road", d: "Was due 2 May", s: "6 days overdue", f: "o", tone: "late" }, { n: "Skin", k: "8 workers, Mill Road", d: "Due 14 May", s: "Due this week", f: "d", tone: "due" },
  { n: "Breathing", k: "5 workers, Dock Street", d: "Due 28 May", s: "Due this month", f: "d", tone: "due" }, { n: "Hand vibration", k: "1 worker, Dock Street", d: "Checked 6 May", s: "Clinician to review", f: "r", tone: "rev" }, { n: "Hearing", k: "20 workers, Dock Street", d: "Checked 6 May", s: "Complete", f: "c", tone: "ok" },
];
export function RecallsScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Surveillance recalls" meta={CLIENTS[0]} />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["o", "Overdue"], ["d", "Due"], ["r", "To review"]]} />
        <ul className="rv rc">{RECALLS.map((r) => <li key={r.n + r.k} data-s={r.f}><span className="rv-n"><b>{r.n}</b><small>{r.k}</small></span><span className={`rv-w date-${r.tone}`}>{r.d}</span>{r.tone === "ok" ? <Pill tone="ok">{r.s}</Pill> : r.tone === "rev" ? <span className="pill pill-info"><Icon name="user" />{r.s}</span> : <Due late={r.tone === "late"}>{r.s}</Due>}</li>)}</ul>
        <Do say="Reminders sent to 12 workers and the site contact." icon="chat">Remind the overdue group</Do>
        <p className="redact-note">Made-up company and sites.</p>
      </div>
    </div>
  );
}
function Schedule({ meta, points, note }: { meta: string; points: [string, string, boolean][]; note: string }) {
  return (
    <div className="screen" data-sched="">
      <Bar app="Recall periods" meta={meta} />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Risks at this site</div><span className="pill pill-info" data-sched-count="" aria-live="polite">{points.filter((p) => p[2]).length} risks set</span></div>
        <div className="sch" role="group" aria-label="Risks at this site">{points.map(([p, w, on]) => <button key={p} type="button" data-point="" aria-pressed={on}><i aria-hidden="true"><Icon name="check" /></i><b>{p}</b><small>{w}</small></button>)}</div>
        <p className="scr-sub"><Icon name="shield" className="inl" />{note}</p>
        <Do say="Saved. New recalls will follow these periods." icon="check">Save periods</Do>
      </div>
    </div>
  );
}
export const PeriodsScreen = () => <Schedule meta={`${CLIENTS[0]}, Mill Road`} note="Example periods, set by the clinical lead for this site. Changes are recorded." points={[["Noise", "Every year", true], ["Vibration", "Every year", true], ["Skin", "Every 6 months", true], ["Breathing", "Every year", false], ["Night work", "Every year", true]]} />;

/* ---------------- 9. Fitness for work: checks by role, renewals ---------------- */
const ROLES: { n: string; k: string; checks: string; out: string; adv: string; ren: string }[] = [
  { n: "Forklift driver", k: "Eyesight, movement", checks: "Eyesight, hearing, movement and a short questionnaire", out: "Fit for the role", adv: "No adjustments needed", ren: "8 May 2028" },
  { n: "Night worker", k: "Questionnaire, call", checks: "Night worker questionnaire and a phone appointment", out: "Fit with adjustments", adv: "No more than three nights in a row until the next review", ren: "8 November 2026" },
  { n: "Work at height", k: "Balance, eyesight", checks: "Balance, eyesight, blood pressure and a short questionnaire", out: "Not fit for now", adv: "Ground-level work until a review on 9 June", ren: "Set at the review" },
];
export function FitnessScreen() {
  const S = ROLES[0];
  const v = ({ checks, out, adv, ren }: (typeof ROLES)[number]) => JSON.stringify({ checks, out, adv, ren });
  return (
    <div className="screen" data-pick="">
      <Bar app="Fitness for work" meta={`${CLIENTS[0]}, 8 May`} />
      <div className="scr-body">
        <div className="picks" role="group" aria-label="Role">{ROLES.map((r, i) => <button key={r.n} type="button" data-pick-btn={v(r)} aria-pressed={i === 0}><b>{r.n}</b><small>{r.k}</small></button>)}</div>
        <div aria-live="polite">
          <p className="for-team"><Icon name="lock" /><span><small>For the clinical team</small><b data-out="checks">{S.checks}</b></span></p>
          <div className="cert"><small>Shared with the employer</small><b data-out="out">{S.out}</b><p data-out="adv">{S.adv}</p><p className="cert-d"><Icon name="calendar" /><span>Renewal: <b data-out="ren">{S.ren}</b></span></p></div>
        </div>
        <p className="redact-note">Made-up outcomes. The clinician makes every decision.</p>
      </div>
    </div>
  );
}
const RENEW: [string, string, string, boolean, string][] = [["Forklift drivers", CLIENTS[0], "3 run out in 9 days", true, "s"], ["Night workers", CLIENTS[1], "11 due in June", false, "l"], ["Work at height", CLIENTS[1], "2 run out in 12 days", true, "s"], ["Drivers", CLIENTS[2], "6 due in July", false, "l"]];
export function RenewalsScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Renewals" meta="All clients" />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["s", "Next 14 days"], ["l", "Later"]]} />
        <ul className="rv two-col">{RENEW.map(([n, c, w, soon, f]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b><small>{c}</small></span><Due late={soon}>{w}</Due></li>)}</ul>
        <Do say="Dates offered to five workers." icon="calendar">Offer appointment dates</Do>
      </div>
    </div>
  );
}

/* ---------------- 10. Employer portal: HR's screen with the line manager's in front ---------------- */
const HR: [string, [string, string, string, Tone][]][] = [
  ["Progress", [["Referral, Mill Road", "Report ready to read", "Ready", "ok"], ["Referral, Dock Street", "Appointment on 19 May", "Booked", "info"], ["New starter, packing", "Outcome shared", "Fit for role", "ok"]]],
  ["Surveillance", [["Hearing, Mill Road", "12 workers", "Overdue", "warn"], ["Skin, Mill Road", "8 workers", "Due 14 May", "info"], ["Breathing, Dock Street", "5 workers", "Due 28 May", "info"]]],
  ["Invoices", [["April invoice", "Purchase order 4471", "Paid", "ok"], ["May invoice", "Purchase order 4471", "Download", "info"], ["Activity report", "January to March", "Download", "info"]]],
];
export function Portal() {
  return (
    <div className="portal2">
      <div className="browser hr" data-tabset=""><div className="browser-bar"><i></i><i></i><i></i><span>portal.calder-oh.example</span></div>
        <div className="scr-body">
          <div className="as-h"><div><small className="scr-sub">HR view</small><div className="scr-title">{CLIENTS[0]}</div></div><button type="button" className="mini-btn" data-new-ref=""><Icon name="plus" /><span>New referral</span></button></div>
          <TabBar id="hr" label="HR view" items={HR.map((h) => h[0])} />
          {HR.map(([k, rows], i) => <Panel key={k} id="hr" i={i}><ul className="rv">{rows.map(([a, b, c, tone]) => <li key={a}><span className="rv-n"><b>{a}</b></span><span className="rv-w">{b}</span>{tone === "warn" ? <Due late>{c}</Due> : <Pill tone={tone}>{c}</Pill>}</li>)}</ul></Panel>)}
          <p className="done-msg" role="status" hidden data-new-msg=""><Icon name="check" /><span>Example referral started. Your provider will book the appointment.</span></p>
        </div>
      </div>
      <div className="screen lm">
        <Bar app="My team" meta="Line manager" />
        <div className="scr-body">
          <p className="scr-title">{WHO}</p>
          <dl className="kv rows"><div><dt>Appointment</dt><dd>Attended, 12 May</dd></div><div><dt>Outcome</dt><dd>Fit with adjustments</dd></div><div><dt>Review</dt><dd>9 June</dd></div></dl>
          <Do say="Your question has been sent to the clinical team." icon="chat" ghost>Ask a question</Do>
          <p className="scr-sub lock-line"><Icon name="lock" className="inl" />Marcus agreed to share this. The record stays with the provider.</p>
        </div>
      </div>
    </div>
  );
}

/** Who can open what, for one employee (homepage section 7, third row). Choose a person to see their view. */
const VIEWERS: { n: string; k: string; see: string; not: string }[] = [
  { n: "Line manager", k: "Larkfield Foods", see: "Dates, outcomes and agreed reports for their own team", not: "Other teams, clinical records" },
  { n: "HR lead", k: "Larkfield Foods", see: "Dates, outcomes, agreed reports and invoices for Larkfield Foods", not: "Other clients, clinical records" },
  { n: "HR lead", k: "Harrowby Council", see: "Nothing about this employee, who works for another client", not: "Everything outside Harrowby Council" },
];
export function AccessScreen() {
  return (
    <div className="screen" data-pick="">
      <Bar app="Who sees what" meta={`${WHO}, ${CLIENTS[0]}`} />
      <div className="scr-body">
        <div className="picks" role="group" aria-label="Portal user">{VIEWERS.map((v, i) => <button key={v.n + v.k} type="button" data-pick-btn={JSON.stringify({ see: v.see, not: v.not })} aria-pressed={i === 0}><b>{v.n}</b><small>{v.k}</small></button>)}</div>
        <div className="sees" aria-live="polite"><p className="yes"><small><Icon name="check" />Can see</small><b data-out="see">{VIEWERS[0].see}</b></p><p className="no"><small><Icon name="lock" />Cannot see</small><b data-out="not">{VIEWERS[0].not}</b></p></div>
        <p className="redact-note">Made-up employee and companies.</p>
      </div>
    </div>
  );
}

/* ---------------- 11. Contract, invoice, client report ---------------- */
export function ContractScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Contract" meta={`${CLIENTS[0]}, to March 2027`} />
      <div className="scr-body">
        <TabBar id="ct" label="Contract" items={["Price list", "Purchase order", "This month"]} />
        <Panel id="ct" i={0}><table className="tbl"><thead><tr><th scope="col">Service</th><th scope="col">Price</th><th scope="col">Billed</th></tr></thead><tbody>{[["Management referral", "£165", "Each"], ["Review appointment", "£85", "Each"], ["Workplace clinic", "£720", "A day"], ["Pre-placement check", "£35", "Each"]].map((r) => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table></Panel>
        <Panel id="ct" i={1}><div className="po"><div className="as-h"><b>Order 4471</b><Pill tone="info">£3,460 left of £18,000</Pill></div><div className="meter" role="img" aria-label="81 percent of the purchase order used"><i style={{ width: "81%" }}></i></div><p className="flag"><Icon name="alert" />About five weeks left at the current rate. Ask the client for a new order.</p></div></Panel>
        <Panel id="ct" i={2}><table className="tbl"><thead><tr><th scope="col">Completed work</th><th scope="col">Number</th><th scope="col">Total</th></tr></thead><tbody>{[["Management referrals", "8", "£1,320"], ["Review appointments", "5", "£425"], ["Workplace clinics", "2 days", "£1,440"]].map((r) => <tr key={r[0]}><td><b>{r[0]}</b></td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody><tfoot><tr><td><b>Ready to invoice</b></td><td></td><td><b>£3,185</b></td></tr></tfoot></table></Panel>
        <p className="redact-note">Made-up company and prices.</p>
      </div>
    </div>
  );
}
export function InvoiceScreen() {
  return (
    <div className="screen">
      <Bar app="Invoice 0318" meta={`${CLIENTS[0]}, May`} />
      <div className="scr-body">
        <div className="as-h"><div className="scr-title">Purchase order 4471</div><Pill tone="info">Ready to check</Pill></div>
        <table className="tbl"><thead><tr><th scope="col">Reference</th><th scope="col">Service</th><th scope="col">Price</th></tr></thead><tbody>{[["LF-2087", "Management referral", "£165"], ["LF-2091", "Management referral", "£165"], ["LF-2094", "Review appointment", "£85"], ["LF-CL12", "Workplace clinic, one day", "£720"]].map((r) => <tr key={r[0]}><td>{r[0]}</td><td><b>{r[1]}</b></td><td>{r[2]}</td></tr>)}</tbody><tfoot><tr><td></td><td><b>Total before VAT</b></td><td><b>£1,135</b></td></tr></tfoot></table>
        <p className="flag clear"><Icon name="shield" />References only. No names and no health information.</p>
        <Do say="Approved and sent to Xero." icon="check">Approve invoice</Do>
      </div>
    </div>
  );
}
const REPORT: [string, string, [string, number, string][]][] = [
  ["Referrals", "New referrals each month", [["Jan", 9, "9"], ["Feb", 12, "12"], ["Mar", 8, "8"], ["Apr", 11, "11"], ["May", 10, "10"]]],
  ["Turnaround", "Working days from referral to report", [["Jan", 11, "11 days"], ["Feb", 10, "10 days"], ["Mar", 9, "9 days"], ["Apr", 9, "9 days"], ["May", 8, "8 days"]]],
  ["Trends", "Main theme of each case, whole workforce, January to May", [["Joints", 18, "18"], ["Wellbeing", 14, "14"], ["Hearing", 7, "7"], ["Skin", 6, "6"], ["Other", 5, "5"]]],
];
export function ReportScreen() {
  return (
    <div className="screen" data-tabset="">
      <Bar app="Client report" meta={`${CLIENTS[0]}, example`} />
      <div className="scr-body">
        <TabBar id="rp" label="Report" items={REPORT.map((r) => r[0])} />
        {REPORT.map(([k, cap, rows], i) => {
          const max = Math.max(...rows.map((r) => r[1])) * 1.15;
          return <Panel key={k} id="rp" i={i}><div className="scr-sub" style={{ marginTop: 10 }}>{cap}</div>
            <ul className="bars">{rows.map(([m, v, l]) => <li key={m} style={css({ "--v": `${(v / max) * 100}%` })}><b>{l}</b><i aria-hidden="true"></i><span>{m}</span></li>)}</ul></Panel>;
        })}
        <p className="flag clear"><Icon name="shield" />Grouped numbers only. No names or personal health information.</p>
        <Do say="Report shared in the client’s portal." icon="doc" ghost>Share with the client</Do>
      </div>
    </div>
  );
}

/* ---------------- 12. Workforce: registrations and matching ---------------- */
const TEAM: [string, string, string, boolean, string][] = [["Dr Helen Osei", "GMC registration", "Checked 2 May", false, "k"], ["Tom Reyes", "Spirometry training", "Runs out in 21 days", true, "a"], ["Lena Fox", "NMC registration", "Checked 28 April", false, "k"], ["Adeel Khan", "Hearing test sign-off", "Runs out in 9 days", true, "a"]];
export function WorkforceScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="NYMO Workforce" meta={PROVIDER} />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["a", "Needs action"], ["k", "Up to date"]]} />
        <ul className="rv two-col">{TEAM.map(([n, w, s, soon, f]) => <li key={n} data-s={f}><span className="rv-n"><b>{n}</b><small>{w}</small></span>{soon ? <Due late>{s}</Due> : <span className="pill pill-ok"><Icon name="check" />{s}</span>}</li>)}</ul>
        <Do say="Reminders sent to two clinicians." icon="mail">Send training reminders</Do>
        <p className="redact-note">Made-up clinicians.</p>
      </div>
    </div>
  );
}
const JOBS: { n: string; k: string; yes: string; no: string; when: string }[] = [
  { n: "Hearing checks", k: "Mill Road, 14 May", yes: "Tom Reyes, Lena Fox", no: "Adeel Khan, sign-off runs out before this date", when: "Both free from 08:00 to 16:00" },
  { n: "Referral, video", k: "Council, 15 May", yes: "Dr Helen Osei, Tom Reyes", no: "Nobody", when: "Dr Osei free at 10:20, Tom Reyes at 14:00" },
  { n: "Breathing checks", k: "Dock Street, 28 May", yes: "Lena Fox", no: "Tom Reyes, training due", when: "Lena Fox free all day" },
];
export function AllocateScreen() {
  const S = JOBS[0];
  return (
    <div className="screen" data-pick="">
      <Bar app="Find a clinician" meta={PROVIDER} />
      <div className="scr-body">
        <div className="picks" role="group" aria-label="Job">{JOBS.map((j, i) => <button key={j.n} type="button" data-pick-btn={JSON.stringify({ yes: j.yes, no: j.no, when: j.when })} aria-pressed={i === 0}><b>{j.n}</b><small>{j.k}</small></button>)}</div>
        <dl className="kv rows" aria-live="polite"><div><dt>Can do this</dt><dd data-out="yes">{S.yes}</dd></div><div><dt>Free</dt><dd data-out="when">{S.when}</dd></div><div><dt>Not for this job</dt><dd data-out="no">{S.no}</dd></div></dl>
        <p className="redact-note">Made-up clinicians.</p>
      </div>
    </div>
  );
}

/* ---------------- 13. Audit trail (security page) ---------------- */
const AUDIT: [string, string, string, string][] = [["14 May 10:31", "Agreed report opened", "P. Nair, manager", "s"], ["14 May 10:14", "Report shared with the employer", DR, "s"], ["14 May 10:12", "Consent recorded, report read first", WHO, "c"], ["13 May 16:40", "Report wording changed", DR, "e"], ["12 May 10:52", "Assessment notes added", NURSE, "e"]];
export function AuditScreen() {
  return (
    <div className="screen" data-filter="">
      <Bar app="Audit trail" meta={WHO} />
      <div className="scr-body">
        <Filter items={[["all", "All"], ["s", "Shared"], ["c", "Consent"], ["e", "Changed"]]} />
        <table className="tbl"><thead><tr><th scope="col">When</th><th scope="col">What</th><th scope="col">Who</th></tr></thead>
          <tbody>{AUDIT.map(([w, t, b, s]) => <tr key={w} data-s={s}><td>{w}</td><td><b>{t}</b></td><td>{b}</td></tr>)}</tbody></table>
        <p className="scr-sub trail"><Icon name="history" className="inl" />Record last viewed by {DR}, today at 09:12</p>
      </div>
    </div>
  );
}

/* ---------------- 14. AI documentation: the draft beside the approved report (brief section 10) ---------------- */
export function AiNotes() {
  return (
    <div className="ai2" data-ai="">
      <div className="screen ai-doc">
        <Bar app="NYMO Smart AI" meta="Draft" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">Management report</div><Pill tone="grey">Draft</Pill></div>
          <div className="letter">
            <p data-line="1"><b>Fit for the role?</b> Yes, <s>probably,</s> with two adjustments for six weeks.</p>
            <p data-line="2"><s>Mentions a private family matter.</s></p>
            <p data-line="3"><b>What would help?</b> <s>Reduced exertion.</s> A later start on Mondays, and a break every two hours.</p>
            <p data-line="4"><b>Next step</b> Review call on 9 June.</p>
          </div>
          <p className="scr-sub"><Icon name="pen" className="inl" />Crossed out: removed by the clinician.</p>
        </div>
      </div>
      <div className="screen ai-final">
        <Bar app="Approved version" meta="14 May" />
        <div className="scr-body">
          <div className="as-h"><div className="scr-title">Management report</div><span className="pill pill-ok" data-ai-state="">Approved</span></div>
          <div className="letter">
            <p data-line="1"><b>Fit for the role?</b> Yes, with two adjustments for six weeks.</p>
            <p data-line="3"><b>What would help?</b> A later start on Mondays, and a break every two hours.</p>
            <p data-line="4"><b>Next step</b> Review call on 9 June.</p>
          </div>
          <div className="stamp" data-approved=""><Icon name="shield" /><div><b>Approved by {DR}</b><small><span data-approved-time="">14 May, 09:46</span>, Marcus to read it first</small></div><button type="button" className="mini-btn ghost" data-ai-reset="">Try the approval</button></div>
          <div className="ai-tools" hidden data-ai-wait=""><button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Approve report</span></button><span className="scr-sub">Nothing is sent until {DR} approves it.</span></div>
        </div>
      </div>
    </div>
  );
}

export const MOCKS: Record<MockName, () => ReactNode> = {
  two: TwoSided, dash: Dashboard, clients: ClientsScreen, cases: CasesScreen, case: CaseScreen, referral: ReferralScreen, trail: ReferralTrail,
  consent: ConsentScreen, questionnaire: QuestionnaireScreen, triage: TriageScreen, recalls: RecallsScreen, periods: PeriodsScreen, fitness: FitnessScreen,
  renewals: RenewalsScreen, portal: Portal, contract: ContractScreen, invoice: InvoiceScreen, report: ReportScreen, workforce: WorkforceScreen,
  allocate: AllocateScreen, ai: AiNotes, audit: AuditScreen,
};
/** Side-by-side views sit flat; every other screen floats on the 3D stage */
export const UNSTAGED = new Set<MockName>(["portal", "ai", "two"]);
