import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, Eyebrow, FaqBlock, Globe, IntegrationLogos, Net, Orbs, Page, ProductsBlock, SecHead,
  SecurityBlocks, Stage, Stepper, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { AiNotes, AccessScreen, ConsentScreen, PlatformHub, Portal, RecallsScreen, ReportScreen, TwoSided } from "@/components/site/Mocks";
import { AUDIENCES, FEATURES, HERO_PHOTO, HOME_FAQS, HOME_PHOTO, PORTAL_LIST, SETUP, SITE } from "@/lib/site/content";
import { HeroBackdrop, Photo, hasHeroPhoto, hasPhoto } from "@/components/site/Photo";
import { pageMeta } from "@/lib/site/meta";

// Copy is from the brief, section by section, word for word.
export const metadata = pageMeta({
  path: "/",
  title: "Occupational Health Software UK | NYMO Occupational Health",
  description: "Software for UK occupational health providers. Manage management referrals, pre-placement checks, health surveillance, employer portals, contracts and reports.",
});

const faqIdx = Array.from({ length: HOME_FAQS }, (_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };

export default function Home() {
  const heroPhoto = hasHeroPhoto(HERO_PHOTO);
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB" },
      faqSchema(faqIdx),
    ]}>
      {/* 1. Hero: a real workplace conversation, with the two-sided view laid across its lower edge */}
      <section className={`hero on-dark${heroPhoto ? " has-photo" : ""}`} aria-labelledby="h1">
        {heroPhoto ? <HeroBackdrop src={HERO_PHOTO} /> : null}
        <Net density=".3" /><Orbs />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="h1" className="rise">Occupational health software for <em>providers and their clients</em></h1>
            <p className="lead rise r2">Manage referrals, pre-placement checks, health surveillance, fitness for work assessments, employer contracts and reports in one platform, with employee records kept confidential.</p>
            <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/occupational-health-management-software/">Explore the Platform</A></div>
            <p className="small rise r4">For occupational health companies, independent clinicians and <span className="nb">in-house</span> teams.</p>
          </div>
          <div className="hero-visual rise r3">
            {heroPhoto ? null : <Globe scale=".3" cx=".55" cy=".3" showLabels={false} />}
            <TwoSided />
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. Connected platform */}
      <section className="sec sec-pale" aria-labelledby="hub-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="hub-h">Many clients, many services, one system</h2>
          <p className="lead" style={mt18}>An occupational health provider might handle referrals for a council, surveillance for a factory and new starter checks for a hospital, each with its own forms, prices and contacts. Spreadsheets and email cannot keep that straight for long.</p>
          <p className="lead">NYMO gives each client its own setup, while your team works from one diary and one set of records.</p>
          <A className="link-arrow" href="/occupational-health-management-software/">See the platform<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Stage ry={3} max={2}><PlatformHub /></Stage></div>
      </div></section>

      {/* 4. Who we support */}
      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead h2="For occupational health services of every size" id="who-h" />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 5. Referral workflow */}
      <Stepper start={3} withCta />

      {/* 6. Platform features */}
      <section className="sec sec-pale" aria-labelledby="feat-h"><div className="wrap">
        <SecHead h2="Everything a busy occupational health provider needs" id="feat-h" />
        <div className="g3">{FEATURES.map((c, i) => <CardLink key={c.t} c={c} i={i % 3} />)}</div>
      </div></section>

      {/* 7. Specialist capabilities */}
      <section className="sec sec-dark on-dark" aria-labelledby="spec-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Built around <em>confidentiality and compliance</em></>} id="spec-h" />
        <div className="split"><div className="prose reveal"><h3>Consent at the right moment</h3><p className="lead">Record what the employee has agreed to share, and whether they want to see the report first. GMC guidance expects doctors to offer this for any report written for an employer. The report stays held until the employee is ready.</p><A className="link-arrow" href="/management-referrals/">Explore management referrals<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><ConsentScreen /></Stage></div></div>
        <div className="split rev"><div className="prose reveal"><h3>Surveillance that does not slip</h3><p className="lead">Set recall periods by client, site and risk. See who is due, who is overdue and whose results need a clinician&rsquo;s review.</p><A className="link-arrow" href="/health-surveillance/">Explore health surveillance<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage ry={4}><RecallsScreen /></Stage></div></div>
        <div className="split"><div className="prose reveal"><h3>Each client sees only what they should</h3><p className="lead">Employers see appointment dates, outcomes and agreed reports for their own staff. They never see another client&rsquo;s data or an employee&rsquo;s clinical record.</p><A className="link-arrow" href="/employer-portals/">Explore employer portals<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><AccessScreen /></Stage></div></div>
      </div></section>

      {/* 8. Employer portals */}
      <section className="sec after-dark" aria-labelledby="po-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="po-h">Give employers a better experience, and fewer phone calls</h2>
          <p className="lead" style={mt18}>HR teams and managers want to know what is happening without chasing. The portal gives them a secure place to act and to check progress.</p>
          <ul className="ticks">{PORTAL_LIST.map((t) => <li key={t}>{t}</li>)}</ul>
          <A className="link-arrow" href="/employer-portals/">Explore employer portals<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><Portal /></div>
      </div></section>

      {/* 9. Contracts and reporting */}
      <section className="sec sec-pale" aria-labelledby="cr-h"><div className="wrap split">
        <div className="prose reveal"><h2 id="cr-h">Show each client the value of your service</h2>
          <p className="lead" style={mt18}>Track every contract&rsquo;s services, prices and volumes, and invoice from completed work. Give clients regular reports on activity and turnaround times, with no personal health information included.</p>
          <div className="link-row"><A className="link-arrow" href="/corporate-contracts-invoicing/">Explore contracts and invoicing<Icon name="arrow" /></A><A className="link-arrow" href="/occupational-health-reporting/">Explore reporting<Icon name="arrow" /></A></div></div>
        <div className="reveal" style={d1}><Stage><ReportScreen /></Stage></div>
      </div></section>

      {/* 10. AI documentation */}
      <section className="sec" aria-labelledby="ai-h"><div className="wrap split ai-split">
        <div className="prose reveal"><Eyebrow>AI documentation</Eyebrow><h2 id="ai-h">Clear advice for managers, written sooner</h2>
          <p className="lead" style={mt18}>NYMO Smart AI helps turn the clinician&rsquo;s notes into a draft report that answers the manager&rsquo;s questions in plain language. The clinician checks what is shared, edits it and approves it.</p>
          <p className="callout">The AI does not decide whether someone is fit for work. That judgement stays with your clinicians.</p>
          <A className="link-arrow" href="/ai-documentation-reporting/">How NYMO Smart AI works<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><AiNotes /></div>
      </div></section>

      {/* 11. Connected NYMO products and integrations */}
      <section className="sec sec-dark on-dark" aria-labelledby="prod-h"><Orbs /><div className="wrap">
        <SecHead h2={<>Connect occupational health with <em>the rest of your service</em></>} id="prod-h" />
        <ProductsBlock />
        <IntegrationLogos />
      </div></section>

      {/* 12. Security and governance */}
      <section className="sec sec-pale after-dark" aria-labelledby="sg-h"><div className="wrap">
        <SecHead h2="Two audiences, one duty of confidence" id="sg-h" />
        <SecurityBlocks />
        <p className="reveal center-link"><A className="link-arrow" href="/security-compliance-integrations/">Read about security and compliance<Icon name="arrow" /></A></p>
      </div></section>

      {/* 13. Implementation */}
      <section className="sec" aria-labelledby="impl-h"><div className="wrap">
        <SecHead h2="Bring your clients across with care" id="impl-h" />
        {hasPhoto(HOME_PHOTO) ? <figure className="group-photo reveal"><Photo src={HOME_PHOTO} sizes="(max-width: 1240px) 94vw, 1200px" /><figcaption>We start with the clients you already have.</figcaption></figure> : null}
        <ol className="setup">{SETUP.map(([t, p], i) => <li key={t} className="reveal" style={vars({ "--d": i })}><span aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{p}</p></li>)}</ol>
        <div className="btn-row reveal"><a className="btn btn-outline" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>

      {/* 14. FAQs */}
      <FaqBlock idx={faqIdx} />
      {/* 15. Final call to action */}
      <CtaBand />
    </Page>
  );
}
