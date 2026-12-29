import { CtaBand, FaqBlock, IntegrationLogos, Page, PageHero, ProductsBlock, Related, SecHead, SecurityBlocks, Stage, TrustStrip, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { HeroPhoto, hasPhoto } from "@/components/site/Photo";
import { AuditScreen, TwoSided } from "@/components/site/Mocks";
import { PAGE_PHOTOS, SECURITY_PAGE as P } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({ path: P.slug, title: P.title, description: P.meta });
const FAQ_IDX = [8, 1, 16, 6];

export default function Security() {
  const photo = PAGE_PHOTOS[P.slug];
  return (
    <Page path={P.slug} schema={[crumbSchema(P.slug, P.h1), faqSchema(FAQ_IDX)]}>
      <PageHero h1={P.h1} lead={P.lead} media={hasPhoto(photo) ? <HeroPhoto src={photo} /> : null} />
      <section className="sec" aria-labelledby="two-h"><div className="wrap">
        <SecHead h2="One employee, two very different views" id="two-h" lead="Occupational health clinicians owe a duty to the employee and to the employer. NYMO keeps the two views apart, with consent between them." />
        <div className="two-wide reveal"><TwoSided /></div>
      </div></section>
      <section className="sec sec-pale" aria-labelledby="s-h"><div className="wrap">
        <SecHead h2="Two audiences, one duty of confidence" id="s-h" lead="Employers receive the report the employee agreed to share, not the clinical record." />
        <SecurityBlocks />
      </div></section>
      <section className="sec sec-dark on-dark" aria-labelledby="au-h"><div className="wrap split rev">
        <div className="prose reveal"><h2 id="au-h">Know who opened it, <em>and when</em></h2><p className="lead" style={{ marginTop: 18 }}>An employee may ask who has read their report. A client may ask when it was sent. NYMO records who viewed, changed or shared a record or report, with the date and time, so you can answer with facts.</p></div>
        <div className="reveal" style={vars({ "--d": 1 })}><Stage ry={4}><AuditScreen /></Stage></div>
      </div></section>
      <section className="sec sec-pale after-dark" aria-labelledby="as-h"><div className="wrap">
        <SecHead h2="Our current assurance" id="as-h" lead="SEQOHS accredits occupational health services, not software. NYMO is designed to help you keep the records accreditation asks for." />
        <TrustStrip bare />
      </div></section>
      <section className="sec" aria-labelledby="int-h"><div className="wrap">
        <SecHead h2="Connected to the systems your team uses" id="int-h" />
        <ProductsBlock />
        <IntegrationLogos />
      </div></section>
      <Related slugs={["/employer-portals/", "/management-referrals/", "/pricing/"]} />
      <FaqBlock idx={FAQ_IDX} h2="Common questions" />
      <CtaBand />
    </Page>
  );
}
