// NYMO Occupational Health: site settings, menus, page data and approved copy.
// Homepage copy is from the handover brief, word for word. Inner pages are written from the brief's sitemap
// and feature notes until their own copy arrives (brief: "Copy for the other 14 pages follows separately").
// Content rules (brief): software only, never an occupational health service. Employers receive the report the
// employee agreed to share, never the clinical record. Checks happen after a job offer ("pre-placement").
// Say "employee", "worker" and "manager". `npm run check:words` tests all of this.
import type { PhotoRef } from "@/components/site/Photo";
import type { IconName } from "@/components/core/icons";

export type Card = { icon?: IconName; t: string; p: string; l: [string, string]; img?: PhotoRef };
export type Feature = [icon: IconName, title: string, text: string];
export type NavItem = [label: string, href: string, desc: string];
export type NavGroup = { id: string; label: string; promo: { title: string; text: string; href: string; cta: string }; items: NavItem[] };
export type MockName =
  | "two" | "dash" | "clients" | "cases" | "case" | "referral" | "trail" | "consent" | "questionnaire" | "triage"
  | "recalls" | "periods" | "fitness" | "renewals" | "portal" | "contract" | "invoice" | "report" | "workforce" | "allocate" | "ai" | "audit";
export type Block = { h2: string; p: string[]; ticks?: string[]; callout?: string; mock: MockName };
export type InnerPage = {
  slug: string; group: string | null; h1: string; title: string; meta: string; lead: string; step: number;
  main: Block; features: { h2: string; items: Feature[] }; second?: Block; related: string[]; faqs: number[];
};

export const SITE = {
  name: "NYMO Occupational Health",
  origin: process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://nymooccupationalhealth.co.uk",
  phone: "0330 088 7169",
  tel: "+443300887169",
  email: "", // to be confirmed by NYMO
  login: "https://app.nymoclinic.co.uk/login", // existing NYMO login: brief says URL to be confirmed
  employerLogin: "", // to be confirmed by NYMO. "Employer log in" shows in the header and menu once this is set
  company: "Nymo Health Ltd",
  // Companies House record; the address is also on NYMO's own Neuro policy pages
  companyNo: "16492528",
  address: "The Exchange, 26 Haslucks Green Road, Shirley, B90 2EL",
  year: 2026,
  topline: "For occupational health providers",
  strap: "Software connecting occupational health providers, clinicians and employers.",
  notice: "NYMO provides software to occupational health providers. We do not carry out assessments or give advice to employers or employees. If you have been referred, please contact the provider named in your appointment letter.",
};

// Footer column 6. No link yet = the site is not confirmed as live, so there is never a dead link.
export const SUITE: [string, string | null][] = [
  ["NYMO Rehabilitation", null],
  ["NYMO Diagnostics", null],
  ["NYMO Clinic", "https://www.nymoclinic.co.uk/"],
  ["NYMO Care", "https://www.nymocare.co.uk/"],
];

export const ASSURANCE: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129", "Independently penetration tested"];

// Header menu, in the order the brief sets
export const NAV: NavGroup[] = [
  {
    id: "services", label: "Services",
    promo: { title: "From referral to agreed report", text: "The manager’s questions, the employee’s consent and the clinician’s advice, kept in the right order.", href: "/management-referrals/", cta: "Follow a referral" },
    items: [
      ["Management referrals", "/management-referrals/", "Referral forms, consent, appointments and reports"],
      ["Pre-placement health assessments", "/pre-placement-health-assessments/", "Questionnaires after a job offer, triage and outcomes"],
      ["Health surveillance", "/health-surveillance/", "Recall lists, test records and results"],
      ["Fitness for work assessments", "/fitness-for-work-assessments/", "Role-specific medicals, outcomes and renewal dates"],
    ],
  },
  {
    id: "platform", label: "Platform",
    promo: { title: "One diary, every client", text: "Clients, services, clinics, records and billing in one system your whole team can work from.", href: "/occupational-health-management-software/", cta: "Explore the platform" },
    items: [
      ["Occupational health management", "/occupational-health-management-software/", "Clients, services, clinics, records and billing"],
      ["Case management", "/occupational-health-case-management/", "Open cases, actions, reviews and outcomes"],
      ["Reporting", "/occupational-health-reporting/", "Activity, turnaround times and anonymous trends"],
      ["AI documentation", "/ai-documentation-reporting/", "Notes and reports drafted for your clinician to approve"],
    ],
  },
  {
    id: "clients", label: "Clients and Team",
    promo: { title: "Fewer calls from clients", text: "Employers refer, check progress and read agreed reports for their own staff, without phoning you.", href: "/employer-portals/", cta: "See the employer portal" },
    items: [
      ["Employer portals", "/employer-portals/", "How employers refer, follow progress and see reports"],
      ["Contracts and invoicing", "/corporate-contracts-invoicing/", "Client prices, service lists, purchase orders and invoices"],
      ["Workforce and competency", "/workforce-competency-management/", "Registrations, training, competencies and allocation"],
    ],
  },
];
export const NAV_LINKS: [string, string][] = [["Security", "/security-compliance-integrations/"], ["Pricing", "/pricing/"]];

// FAQs. 0-9: brief section 14, in order (the homepage shows these). 10 on: product pages only.
// Answers may contain links (trusted copy).
export const HOME_FAQS = 10;
export const FAQS: [question: string, answerHtml: string][] = [
  ["What is NYMO Occupational Health?", "It is software for UK occupational health providers. It covers referrals, pre-placement checks, health surveillance, fitness for work, employer portals, contracts and reporting."],
  ["Can employers see employees’ medical records?", "No. Employers see only the reports and outcomes the employee has agreed to share."],
  ["Can employees see a report before it is sent?", "Yes. You can record whether the employee wants to see it first, and hold it until they have."],
  ["Can we set up different services and prices for each client?", "Yes. Each employer can have its own services, forms, prices, contacts and reports."],
  ["Does it support health surveillance?", "Yes. You can set recall periods, record results and see who is due or overdue."],
  ["Can it handle pre-placement questionnaires?", "Yes. Send questionnaires after a job offer, and flag the ones that need a clinician."],
  ["Are you SEQOHS accredited?", "SEQOHS accredits occupational health services, not software. NYMO is designed to help providers keep the records accreditation asks for."],
  ["Can we manage our clinicians’ training and registrations?", "Yes. NYMO Workforce keeps registrations, training and competencies in one place."],
  ["How is data protected?", "Data is held in the UK, access is controlled by role and client, and activity is recorded in an audit trail. Our <a href=\"/security-compliance-integrations/\">security page</a> lists our current assurance."],
  ["How much does it cost?", "The price depends on your team size, clients and the features you need. <a href=\"/book-a-demo/\" data-intent=\"quote\">Request a quote</a> and we will explain the options."],
  // product pages
  ["What does a manager see while a referral is in progress?", "The appointment date, the status and who to contact. When the employee has agreed, the report appears there too. Assessment notes, health history and results never do."],
  ["What happens if the employee does not agree to share the report?", "The report stays held and your clinician records the employee’s decision. The manager can still see that the appointment took place, so nobody has to guess or chase."],
  ["Can a questionnaire be sent before a job offer?", "It is designed to be sent after one, because employers generally cannot ask health questions before a job offer. The request form asks the employer to confirm that an offer has been made."],
  ["Can recall periods be different for each client?", "Yes. You can set them by client, site and risk. Your clinical lead decides the periods, and NYMO keeps the dates."],
  ["Does the AI decide whether someone is fit for work?", "No. NYMO Smart AI drafts notes and reports. It does not decide whether someone is fit for work. That judgement stays with your clinicians."],
  ["What goes into a client activity report?", "Referral numbers, services used, turnaround times and grouped trends for that client. It does not include names or personal health information."],
  ["Can one manager see another team’s employees?", "No. You choose which employees each portal user can see. A line manager sees their own team, and never another client’s staff."],
  ["Can we keep using our own forms and report templates?", "Yes. We set up your referral forms, questionnaires and report templates with you before you go live, and each client can have its own version."],
  ["How do invoices get the right price?", "Each client has its own price list. When an appointment is completed, NYMO uses that client’s price and purchase order, and your team checks the invoice before it is sent."],
  ["Can we run clinics at a client’s workplace?", "Yes. You can book appointments at your own clinic, at a client’s site, by phone or by video, all in one diary."],
];

// Referral workflow (brief section 5): seven steps. Steps 4 and 6 are consent points. The last two values are what
// each side sees at that step, for the two-sided view.
export const WORKFLOW: { t: string; p: string; who: string; consent?: true; team: string; employer: string }[] = [
  { t: "Refer", p: "The manager sends a referral with their questions through the employer portal.", who: "Manager", team: "The reason for referral and three questions to answer", employer: "Referral sent, 8 May" },
  { t: "Triage", p: "Your team checks the referral and books the right clinician.", who: "Your team", team: "Referral checked, occupational health nurse chosen", employer: "Appointment booked, 12 May" },
  { t: "Assess", p: "The clinician sees the employee in person, by phone or by video.", who: "Clinician and employee", team: "Assessment notes, saved to the clinical record", employer: "Appointment attended" },
  { t: "Consent", p: "The employee agrees what can be shared, and can see the report first.", who: "Employee", consent: true, team: "What the employee agreed to share, and when", employer: "Nothing new until the employee agrees" },
  { t: "Report", p: "The clinician writes advice that answers the manager’s questions.", who: "Clinician", team: "Draft report beside the clinical notes", employer: "Report being written" },
  { t: "Share", p: "The agreed report goes to the employer, never the clinical notes.", who: "Your team", consent: true, team: "Notes, history and results stay here", employer: "The agreed report, ready to read" },
  { t: "Review", p: "Follow-ups are planned where needed, and the case is closed.", who: "Clinician and manager", team: "Review planned, open actions closed", employer: "Next review, 9 June" },
];

/* ---------- real-life photos ----------
   Brief: "Photos of OH nurses and doctors with workers from different industries, such as offices, warehouses,
   hospitals and building sites". Avoid hard hats as decoration, injured workers, held backs and stopwatches.
   Files: public/images, credits: public/images/CREDITS.md. A photo that is not there is left out. */
const PH = {
  platform: ["clinical-team-tablet", "Two clinicians look at a tablet together"],
  cases: ["case-review", "Two doctors talk through a case with a tablet in a consulting room"],
  referral: ["manager-and-employee", "Two colleagues talk across a desk in a bright, quiet office"],
  starter: ["new-starter", "A new starter smiles at a standing desk in a large open office"],
  hearing: ["hearing-check", "A worker wearing test headphones raises a finger during a hearing check"],
  fitness: ["fitness-assessment", "A doctor takes a worker’s blood pressure at a desk during an assessment"],
  portal: ["manager-at-laptop", "A manager in glasses smiles at a laptop in the office"],
  contract: ["contract-conversation", "Two people talk through a contract over coffee in an office lounge"],
  report: ["client-review-meeting", "Three people discuss a client review around a white meeting table"],
  workforce: ["hospital-corridor", "Two people share a joke in a hospital corridor"],
  notes: ["writing-the-report", "Hands type a report on a laptop beside a stethoscope"],
  independent: ["independent-clinician", "A person smiles as they work on a laptop at a tidy desk"],
  inhouse: ["in-house-team", "A team in high-visibility vests and safety glasses listen to a colleague in a warehouse"],
  sites: ["building-site-team", "Two workers in hard hats and high-visibility vests look over a clipboard on site"],
  corporate: ["corporate-team", "Colleagues gather around a laptop in a bright office"],
} satisfies Record<string, PhotoRef>;

export const HERO_PHOTO: PhotoRef = ["hero-warehouse", "A warehouse worker in a high-visibility vest shares a smile with a colleague holding a clipboard"];
export const HOME_PHOTO: PhotoRef = PH.report;
export const PAGE_PHOTOS: Record<string, PhotoRef> = {
  "/occupational-health-management-software/": PH.platform, "/occupational-health-case-management/": PH.cases,
  "/management-referrals/": PH.referral, "/pre-placement-health-assessments/": PH.starter,
  "/health-surveillance/": PH.hearing, "/fitness-for-work-assessments/": PH.fitness,
  "/employer-portals/": PH.portal, "/corporate-contracts-invoicing/": PH.contract,
  "/occupational-health-reporting/": PH.report, "/workforce-competency-management/": PH.workforce,
  "/ai-documentation-reporting/": PH.notes, "/security-compliance-integrations/": PH.independent,
};

// Connected platform diagram (brief section 3): five people around one provider system
export const HUB: { id: string; icon: IconName; t: string; line: string }[] = [
  { id: "employer", icon: "clinic", t: "Employer", line: "Three clients, each with their own forms, prices and contacts" },
  { id: "manager", icon: "user", t: "Manager", line: "Referral sent with three questions, appointment date shown" },
  { id: "employee", icon: "chat", t: "Employee", line: "Appointment confirmed, asked to see the report first" },
  { id: "clinician", icon: "clipboard", t: "Clinician", line: "Four appointments today, one report to approve" },
  { id: "accounts", icon: "card", t: "Accounts", line: "May invoice ready to check, purchase order matched" },
];

// Who we support (brief section 4): four equal cards, no icons
export const AUDIENCES: Card[] = [
  { t: "Occupational health companies", p: "Run services for many employers, sites and contracts from one place.", l: ["Occupational health management", "/occupational-health-management-software/"], img: PH.sites },
  { t: "Independent clinicians", p: "Manage your clients, appointments, reports and invoices without an office team.", l: ["Occupational health management", "/occupational-health-management-software/"], img: PH.independent },
  { t: "In-house occupational health teams", p: "Serve your own organisation’s departments, with clear reporting for leaders.", l: ["Reporting", "/occupational-health-reporting/"], img: PH.inhouse },
  { t: "Corporate healthcare providers", p: "Add occupational health to the wider services you offer employers.", l: ["Contracts and invoicing", "/corporate-contracts-invoicing/"], img: PH.corporate },
];

// Platform features (brief section 6): six cards, each with one line icon
export const FEATURES: Card[] = [
  { icon: "mail", t: "Referral management", p: "Receive, triage and track referrals, with each manager’s questions kept together.", l: ["Management referrals", "/management-referrals/"] },
  { icon: "form", t: "Pre-placement checks", p: "Send health questionnaires after a job offer, and flag those that need a clinician.", l: ["Pre-placement health assessments", "/pre-placement-health-assessments/"] },
  { icon: "repeat", t: "Health surveillance recalls", p: "Keep lists of who is due a check, record results and send reminders.", l: ["Health surveillance", "/health-surveillance/"] },
  { icon: "calendar", t: "Clinics and diaries", p: "Book clinicians across sites, workplaces and remote appointments.", l: ["Occupational health management", "/occupational-health-management-software/"] },
  { icon: "folder", t: "Client setup", p: "Give each employer its own forms, services, prices and contacts.", l: ["Contracts and invoicing", "/corporate-contracts-invoicing/"] },
  { icon: "chart", t: "Reports and invoices", p: "Produce client reports and invoices from the work you have done.", l: ["Reporting", "/occupational-health-reporting/"] },
];

export const SECURITY: { t: string; p: string }[] = [
  { t: "Separate employer views", p: "Employers see only their own staff and only the information agreed for sharing." },
  { t: "Controlled access", p: "Role-based permissions separate clinical, admin and account management staff." },
  { t: "Clear audit trail", p: "See who viewed, changed or shared a record or report, and when." },
  { t: "UK data hosting", p: "Data is held in secure UK cloud infrastructure and handled in line with UK GDPR." },
];

// Implementation (brief section 13)
export const SETUP: [title: string, text: string][] = [
  ["Plan", "We map your clients, services, sites, prices and reports."],
  ["Configure", "We set up your forms, recall periods, report templates and employer portals."],
  ["Move and train", "We help import employee records and train your clinicians and administrators."],
  ["Go live", "You start work with UK-based support on hand."],
];

// Trust strip (brief section 2): the marks alone, each linking to the Security page
export const TRUST: string[] = ["Cyber Essentials", "DSP Toolkit", "DTAC", "DCB0129 clinical safety", "Independently penetration tested"];

export const PRODUCTS: [name: string, text: string, badge: string, core: boolean][] = [
  ["NYMO Clinic", "Appointments, records and clinic management.", "Cl", true],
  ["NYMO Workforce", "Clinician registrations, training and competencies.", "Wf", true],
  ["NYMO Smart AI", "Notes and reports drafted for clinician approval.", "AI", false],
  ["NYMO Pay", "Invoices and payments.", "Pay", false],
];
// Name and logo (public/integrations/<logo>.svg, see CREDITS.md there). null = not a company, so no logo
export const INTEGRATIONS: [name: string, logo: string | null][] = [
  ["Laboratory connections", null], ["Google Calendar", "google-calendar"], ["Outlook", "outlook"], ["Zoom", "zoom"],
  ["Xero", "xero"], ["QuickBooks", "quickbooks"], ["Stripe", "stripe"],
];

export const PORTAL_LIST = ["Send referrals and new starter requests", "See appointment dates and status", "Receive agreed reports and fitness outcomes", "View surveillance due dates for their teams", "Download invoices and activity reports"];

/* Inner pages (sitemap 2-12). Built from the shared parts: short hero, problem, workflow with
   screens, feature cards, related pages, FAQs, final call to action.
   `step` = which workflow step opens first. `mock` = which interactive screen. */
export const INNER: InnerPage[] = [
  {
    slug: "/occupational-health-management-software/", group: "Platform", h1: "Occupational health management software",
    title: "Occupational Health Management Software UK | NYMO",
    meta: "Occupational health management software for UK providers. Run clients, services, clinics, records and billing for every employer from one platform.",
    lead: "Clients, services, clinics, records and billing, in one platform your whole team can work from.",
    step: 0,
    main: {
      h2: "One list for the whole day, whoever the client is",
      p: ["Ten employers can mean ten sets of forms, ten price lists and ten people asking how things are going. When each one lives in its own spreadsheet, the busy ones get attention and the quiet ones slip.", "NYMO brings the work together. Your team sees today’s clinics, the referrals waiting for triage, the reports to approve and the recalls that are due, across every client."],
      ticks: ["One diary for clinics, client sites, phone and video", "Every task shows which client it belongs to", "Clinical records kept apart from client accounts"],
      mock: "dash",
    },
    features: {
      h2: "What your team works with every day", items: [
        ["folder", "Clients and contacts", "Sites, managers, services and prices for each employer you work with."],
        ["calendar", "Clinics and diaries", "Book rooms, workplace clinics and remote appointments in one place."],
        ["record", "Employee records", "Assessments, letters, consent and recalls in date order, for clinical staff only."],
        ["mail", "Referrals and requests", "Everything a client sends arrives in one queue, ready to triage."],
        ["card", "Billing", "Completed work becomes an invoice at that client’s own prices."],
        ["users", "Roles for every team", "Clinical, admin and account staff each see what their job needs."],
      ],
    },
    second: {
      h2: "Every client set up its own way", p: ["A council, a factory and a hospital ask for different things. Give each one its own services, forms, contacts and prices, then let your team work the same way for all of them."],
      mock: "clients",
    },
    related: ["/occupational-health-case-management/", "/corporate-contracts-invoicing/", "/pricing/"], faqs: [0, 3, 19, 9],
  },
  {
    slug: "/occupational-health-case-management/", group: "Platform", h1: "Occupational health case management",
    title: "Occupational Health Case Management Software | NYMO",
    meta: "Occupational health case management software for UK providers. Keep open cases, actions, review dates and outcomes together for every client.",
    lead: "Open cases, actions, reviews and outcomes, with a clear next step for every employee.",
    step: 6,
    main: {
      h2: "No case left waiting for someone to remember",
      p: ["Most cases do not end with one appointment. There is a GP letter to wait for, a review to plan or an adjustment to check. The gaps between those steps are where cases go quiet.", "NYMO gives every open case an owner, a next action and a date. Your clinical lead can see what is moving, what is waiting and who it is waiting for."],
      ticks: ["A named owner and a next action on every case", "Waiting for the employee, the GP or the manager, shown clearly", "Closed with a recorded outcome"],
      mock: "cases",
    },
    features: {
      h2: "Steady progress, from open to closed", items: [
        ["clipboard", "Actions and owners", "Give each task to a person, with a date and a reminder."],
        ["history", "One timeline", "Referral, appointments, consent, reports and reviews in order."],
        ["calendar", "Planned reviews", "Set the next review before the case leaves the clinician’s screen."],
        ["mail", "Further information", "Record consent for a GP or specialist letter, and track the reply."],
        ["doc", "Outcomes", "Record how the case ended, ready for your client reports."],
        ["chat", "Messages in the case", "Questions and answers stay with the case, not in an inbox."],
      ],
    },
    second: {
      h2: "See a whole case on one screen", p: ["What has been done, what is next and what the employee has agreed to share. Anyone covering for a colleague can pick the case up without starting again."],
      mock: "case",
    },
    related: ["/management-referrals/", "/occupational-health-reporting/", "/workforce-competency-management/"], faqs: [10, 11, 17, 8],
  },
  {
    slug: "/management-referrals/", group: "Services", h1: "Management referrals",
    title: "Management Referral Software for OH Providers | NYMO",
    meta: "Management referral software for occupational health providers: referral forms, employee consent, appointments and reports that answer the manager.",
    lead: "Referral forms, consent, appointments and reports that answer the questions the manager asked.",
    step: 0,
    main: {
      h2: "Carry the manager’s questions through to the answer",
      p: ["A good referral asks clear questions. By the time the report is written, those questions are often three emails back, and the manager phones to ask what the advice means.", "In NYMO the questions stay with the case. The clinician sees them during the assessment and answers each one in the report, in plain language."],
      ticks: ["Referral forms that prompt for clear questions", "Consent recorded before anything is shared", "Appointment dates and status shown to the manager"],
      mock: "referral",
    },
    features: {
      h2: "A fair process for everyone in it", items: [
        ["form", "Referral forms", "Each client gets a form with the questions and reasons that suit them."],
        ["clipboard", "Triage", "Check the referral, ask for missing details and choose the right clinician."],
        ["video", "Any type of appointment", "In person, at the workplace, by phone or by video."],
        ["shield", "Consent", "Record what the employee has agreed to share, in their own time."],
        ["doc", "Reports that answer", "Each of the manager’s questions has its own answer."],
        ["repeat", "Reviews", "Plan a follow-up when it is needed, and close the case when it is not."],
      ],
    },
    second: {
      h2: "The employee can see the report first", p: ["Record whether the employee wants to read the report before it goes to their manager. If they do, it stays held until they have."],
      callout: "Employers receive the report the employee agreed to share, not the clinical record.",
      mock: "consent",
    },
    related: ["/occupational-health-case-management/", "/employer-portals/", "/ai-documentation-reporting/"], faqs: [2, 10, 11, 17],
  },
  {
    slug: "/pre-placement-health-assessments/", group: "Services", h1: "Pre-placement health assessments",
    title: "Pre-Placement Health Assessment Software | NYMO",
    meta: "Pre-placement health assessment software for UK providers. Send questionnaires after a job offer, triage the answers and share fitness outcomes.",
    lead: "Questionnaires sent after a job offer, answers triaged by your team and clear outcomes for the employer.",
    step: 1,
    main: {
      h2: "Ready for day one, with the right support in place",
      p: ["Employers generally cannot ask health questions before a job offer. Once the offer is made, time is short, and a slow questionnaire can hold up a start date.", "NYMO sends the questionnaire when the employer confirms the offer. Straightforward answers move on quickly, and anything that needs a conversation goes to a clinician."],
      ticks: ["Sent after the job offer, never before", "Answers that need a clinician are flagged", "The employer sees the outcome, not the answers"],
      callout: "These checks help a new starter do the job well. They are not a way to choose between people.",
      mock: "triage",
    },
    features: {
      h2: "Quick for most people, careful for everyone", items: [
        ["mail", "New starter requests", "Employers send a name, a role and a start date through the portal."],
        ["form", "Questions that fit the role", "An office worker and a night porter do not need the same form."],
        ["mobile", "Easy to complete", "New starters can finish the form on a phone and come back to it."],
        ["alert", "Flags for a clinician", "Your clinical lead chooses which answers need a closer look."],
        ["phone", "A call when it helps", "Book a phone or video appointment straight from the questionnaire."],
        ["doc", "Clear outcomes", "Fit for the role, or fit with adjustments, with practical advice."],
      ],
    },
    second: {
      h2: "From job offer to agreed outcome", p: ["See where every new starter is, and which ones have a start date coming up. The employer can check progress in the portal without phoning your office."],
      mock: "questionnaire",
    },
    related: ["/fitness-for-work-assessments/", "/employer-portals/", "/health-surveillance/"], faqs: [5, 12, 1, 17],
  },
  {
    slug: "/health-surveillance/", group: "Services", h1: "Health surveillance",
    title: "Health Surveillance Software for OH Providers | NYMO",
    meta: "Health surveillance software for occupational health providers. Keep recall lists, test records and results for noise, vibration, skin and breathing.",
    lead: "Recall lists, test records and results for noise, vibration, skin, breathing and similar risks.",
    step: 2,
    main: {
      h2: "Know who is due before the client asks",
      p: ["Surveillance is a promise that comes round again and again. People change shifts, move site or start work with a new risk, and a yearly spreadsheet cannot keep up.", "NYMO keeps one recall list across every client. You can see who is due, who is overdue and whose results need a clinician’s review."],
      ticks: ["Due, overdue and needs review, always shown in words", "Reminders sent to the employee and the site contact", "Results kept in the clinical record"],
      mock: "recalls",
    },
    features: {
      h2: "Surveillance your clients can rely on", items: [
        ["repeat", "Recall lists", "Every worker, risk and next date, for every client and site."],
        ["pulse", "Test records", "Hearing, breathing, skin and hand checks, recorded in the same way each time."],
        ["history", "Results over time", "Compare this year’s result with the last ones, side by side."],
        ["alert", "Results to review", "A result that needs a second look goes to a named clinician."],
        ["calendar", "Workplace clinics", "Plan a day on site and fill it from the recall list."],
        ["doc", "Outcomes for the employer", "Confirm that checks are complete, without sharing the test results."],
      ],
    },
    second: {
      h2: "Recall periods for each site and risk", p: ["Set the period once for each risk, then let NYMO work out the dates. If someone changes job, their recalls can change with them."],
      callout: "Your clinical lead sets the periods. The software keeps the dates.",
      mock: "periods",
    },
    related: ["/fitness-for-work-assessments/", "/occupational-health-reporting/", "/employer-portals/"], faqs: [4, 13, 1, 19],
  },
  {
    slug: "/fitness-for-work-assessments/", group: "Services", h1: "Fitness for work assessments",
    title: "Fitness for Work Assessment Software | NYMO",
    meta: "Fitness for work assessment software for UK occupational health providers. Record role-specific medicals, clear outcomes and renewal dates.",
    lead: "Role-specific medicals, clear outcomes and renewal dates that nobody has to remember.",
    step: 4,
    main: {
      h2: "The right checks for the job someone does",
      p: ["Driving a forklift, working at night and working at height each call for different checks. When the list sits in someone’s head, two clinicians can assess the same role in two ways.", "NYMO sets out the checks for each role. The clinician records the findings, makes the decision and gives the employer an outcome they can act on."],
      ticks: ["A checklist for each role, approved by your clinical lead", "Fit, fit with adjustments or not fit for now, with advice", "A renewal date set at the same time"],
      callout: "The clinician decides whether someone is fit for the role. NYMO keeps the record.",
      mock: "fitness",
    },
    features: {
      h2: "Consistent, practical and easy to explain", items: [
        ["clipboard", "Role templates", "The checks, questions and wording for each type of medical."],
        ["pen", "Findings", "Recorded once, in the clinical record, by the person who did the check."],
        ["doc", "Outcome certificates", "The outcome, any adjustments and the renewal date, and nothing more."],
        ["calendar", "Renewal dates", "See what runs out this month and book the next medical early."],
        ["chat", "Adjustments that make sense", "Plain advice a manager can put in place on Monday."],
        ["history", "Previous outcomes", "What changed since last time, and who recorded it."],
      ],
    },
    second: {
      h2: "Renewals booked before they run out", p: ["See which medicals are coming up for renewal, by client and by role. Send a reminder, offer dates and keep people in the job they know."],
      mock: "renewals",
    },
    related: ["/health-surveillance/", "/pre-placement-health-assessments/", "/workforce-competency-management/"], faqs: [14, 1, 13, 19],
  },
  {
    slug: "/employer-portals/", group: "Clients and Team", h1: "Employer portals",
    title: "Occupational Health Employer Portal Software | NYMO",
    meta: "Employer portal software for occupational health providers. Clients refer, follow progress and read agreed reports, with clinical records kept private.",
    lead: "A secure place for your clients to refer, follow progress and read the reports employees agreed to share.",
    step: 5,
    main: {
      h2: "Answer the question before the phone rings",
      p: ["“Has he been seen yet?” “Is the report ready?” Fair questions, asked many times a week. Each one takes somebody away from the work the client is waiting for.", "The portal answers them. HR teams see their whole organisation, line managers see their own team, and nobody sees a clinical record."],
      ticks: PORTAL_LIST,
      mock: "portal",
    },
    features: {
      h2: "Helpful for clients, careful with information", items: [
        ["mail", "Referrals and requests", "Send a referral or a new starter request in a few minutes."],
        ["calendar", "Dates and status", "See what is booked, attended and waiting, without phoning."],
        ["doc", "Agreed reports", "Read a report once the employee has agreed to share it."],
        ["repeat", "Surveillance dates", "See which team members are due, so shifts can be planned."],
        ["card", "Invoices", "Download invoices and activity reports whenever they are needed."],
        ["lock", "Private by design", "Each client is separate. Clinical notes are never part of the portal."],
      ],
    },
    second: {
      h2: "The same employee, seen from two sides", p: ["Your clinician sees the full record. The employer sees the appointment, the outcome and the agreed report. Consent sits between the two. Try it: withdraw consent and watch what the employer can see."],
      mock: "two",
    },
    related: ["/management-referrals/", "/security-compliance-integrations/", "/corporate-contracts-invoicing/"], faqs: [1, 16, 10, 2],
  },
  {
    slug: "/corporate-contracts-invoicing/", group: "Clients and Team", h1: "Corporate contracts and invoicing",
    title: "Occupational Health Contracts and Invoicing | NYMO",
    meta: "Contract and invoicing software for occupational health providers. Keep client prices, service lists, purchase orders and invoices in one place.",
    lead: "Client prices, service lists, purchase orders and invoices, kept with the work they belong to.",
    step: 6,
    main: {
      h2: "Invoice the work you did, at the price you agreed",
      p: ["One client pays per referral, another by the day and a third has a fixed yearly price. At the end of the month, somebody works it all out by hand and hopes nothing was missed.", "NYMO keeps each client’s services, prices and purchase orders together. When work is completed, it is ready to invoice at the right price."],
      ticks: ["A price list for each client", "Purchase orders with the amount left to use", "Invoices built from completed work"],
      mock: "contract",
    },
    features: {
      h2: "Clear for you, clear for your client", items: [
        ["folder", "Service lists", "Show each client only the services in their contract."],
        ["card", "Client prices", "Per appointment, per day or a fixed fee, as you agreed."],
        ["clipboard", "Purchase orders", "See what is left before an order runs out, not after."],
        ["doc", "Invoices", "Completed work, dates and references, without health information."],
        ["calendar", "Contract dates", "See renewals coming up in time to have a proper conversation."],
        ["link", "Accounts", "Works with Xero, QuickBooks and Stripe."],
      ],
    },
    second: {
      h2: "Invoices without names or health details", p: ["An accounts team needs a reference, a service and a price. They do not need to know who was seen or why. NYMO keeps the invoice useful and the employee’s details private."],
      mock: "invoice",
    },
    related: ["/occupational-health-reporting/", "/employer-portals/", "/pricing/"], faqs: [3, 18, 15, 9],
  },
  {
    slug: "/occupational-health-reporting/", group: "Platform", h1: "Occupational health reporting",
    title: "Occupational Health Reporting Software | NYMO",
    meta: "Occupational health reporting software for UK providers. Show each client their activity, turnaround times and anonymous trends, with no names.",
    lead: "Activity, turnaround times and anonymous trends for each client, ready for the next review meeting.",
    step: 6,
    main: {
      h2: "Walk into the review meeting with the facts",
      p: ["Clients renew when they can see what they are getting. Pulling the numbers together by hand takes a day, and it is a day nobody has at the end of a quarter.", "NYMO builds each client’s report from the work already recorded: referrals, turnaround times, services used and themes across the workforce."],
      ticks: ["A report for each client, on the dates you agree", "Turnaround times beside the target in the contract", "Grouped trends, with no names or personal health information"],
      mock: "report",
    },
    features: {
      h2: "Numbers your clients can use", items: [
        ["chart", "Referral numbers", "How many, from which sites and for which services."],
        ["history", "Turnaround times", "From referral to appointment, and from appointment to report."],
        ["users", "Anonymous trends", "Themes across a workforce that help employers plan support."],
        ["repeat", "Surveillance progress", "How many checks are complete, due and overdue by site."],
        ["layout", "Reports for your own team", "Clinic use, open cases and reports waiting for approval."],
        ["mail", "Ready to send", "Save a report, add your comments and share it through the portal."],
      ],
    },
    related: ["/corporate-contracts-invoicing/", "/health-surveillance/", "/occupational-health-management-software/"], faqs: [15, 1, 3, 8],
  },
  {
    slug: "/workforce-competency-management/", group: "Clients and Team", h1: "Workforce and competency management",
    title: "OH Workforce and Competency Management Software | NYMO",
    meta: "Workforce and competency software for occupational health providers. Track clinician registrations, training and competencies, and allocate work.",
    lead: "Clinician registrations, training and competencies, so the right person is booked for every job.",
    step: 1,
    main: {
      h2: "Show that the right person did the work",
      p: ["Clients ask who will carry out their assessments and whether they are qualified. So do accreditation visits. The answer should not depend on one person’s folder.", "NYMO Workforce keeps registrations, training and competencies in one place, with a reminder before anything runs out."],
      ticks: ["Registration numbers and renewal dates", "Training and competencies, with evidence attached", "Reminders for the clinician and your clinical lead"],
      mock: "workforce",
    },
    features: {
      h2: "A team you can stand behind", items: [
        ["shield", "Registrations", "Keep GMC, NMC and HCPC details with the date each was last checked."],
        ["clipboard", "Competencies", "Record who can carry out each type of check, and who signed it off."],
        ["calendar", "Training dates", "See what is due this month and what needs booking."],
        ["users", "Employed and associate clinicians", "The same record for your own staff and for people you call on."],
        ["folder", "Evidence", "Certificates and sign-offs stored beside each entry."],
        ["search", "Ready for a visit", "Find the record you have been asked for in a few seconds."],
      ],
    },
    second: {
      h2: "Match the clinician to the job", p: ["Choose the work and see who is trained, registered and free. If somebody’s competency has run out, you will know before the booking is made."],
      mock: "allocate",
    },
    related: ["/occupational-health-management-software/", "/health-surveillance/", "/security-compliance-integrations/"], faqs: [7, 6, 19, 8],
  },
  {
    slug: "/ai-documentation-reporting/", group: "Platform", h1: "AI documentation and reporting",
    title: "AI Documentation for Occupational Health | NYMO Smart AI",
    meta: "AI documentation for occupational health providers. NYMO Smart AI drafts notes and management reports for your clinician to check, edit and approve.",
    lead: "NYMO Smart AI drafts notes and management reports. Your clinician checks, edits and approves every one.",
    step: 4,
    main: {
      h2: "A first draft, never the final word",
      p: ["A clear management report takes time. It has to answer the questions, use plain language and leave out anything the employee has not agreed to share.", "NYMO Smart AI prepares a draft from the clinician’s notes and the manager’s questions. The clinician corrects it, removes what should stay private and approves it. Both versions stay on the record."],
      callout: "The AI does not decide whether someone is fit for work. That judgement stays with your clinicians.",
      mock: "ai",
    },
    features: {
      h2: "Less typing, the same control", items: [
        ["sparkle", "Assessment notes", "A structured draft from the appointment, ready to correct."],
        ["doc", "Management reports", "Each question from the referral has its own answer."],
        ["chat", "Plain language", "Advice a manager can follow without a medical dictionary."],
        ["pen", "You edit every word", "Change the wording, or take out details that should not be shared."],
        ["shield", "Approval on record", "Nothing is sent until a clinician approves it, with their name and the time."],
        ["history", "Both versions kept", "The draft and the approved version stay together in the audit trail."],
      ],
    },
    related: ["/management-referrals/", "/occupational-health-case-management/", "/security-compliance-integrations/"], faqs: [14, 2, 17, 8],
  },
];

// Sitemap 13: its own layout (app/security-compliance-integrations/page.tsx)
export const SECURITY_PAGE = {
  slug: "/security-compliance-integrations/", h1: "Compliance, security and integrations",
  title: "Security, Compliance and Integrations | NYMO",
  meta: "Security and integrations for occupational health providers: separate employer views, role-based access, audit trails and UK data hosting.",
  lead: "Assurance, confidentiality, access controls and connected systems, for providers who answer to employees and employers.",
};

export const ALL_PAGES: [path: string, name: string][] = [
  ["/", "Homepage"], ...INNER.map((p): [string, string] => [p.slug, p.h1]),
  [SECURITY_PAGE.slug, SECURITY_PAGE.h1], ["/pricing/", "Pricing"], ["/book-a-demo/", "Book a demo"],
  ["/privacy-policy/", "Privacy policy"], ["/cookie-policy/", "Cookie policy"], ["/terms/", "Terms and conditions"], ["/accessibility/", "Accessibility"],
];
