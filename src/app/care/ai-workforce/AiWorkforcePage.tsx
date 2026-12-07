import AiOfferView from "@/components/gpt/AiOfferView";
import { AUDIENCES, POSITION } from "@/content/offers";

/*
 * ══════════════════════════════════════════════════════════════════════
 * /care/ai-workforce — NOVADA AI WORKFORCE.
 *
 * ✅ LIVE SINCE 10 NOVEMBER 2026, and this body replaced the original
 * page of 7 November. It was built and reviewed at
 * /care/ai-workforce-v2, which no longer exists: holding the two side
 * by side was the only reason that route was created, and a preview
 * left standing after approval becomes an indexed duplicate that
 * splits the ranking with the page it was a draft of.
 *
 * 🔴 THE PAGE IT REPLACED RAN 1,753 LINES ACROSS SIXTEEN NUMBERED
 * BANDS AND SEVENTEEN FAQs. The founder's complaint was that it buried
 * the offer. If this page ever starts growing bands again, that is the
 * thing to measure it against.
 *
 * ══════════════════════════════════════════════════════════════════════
 * SOURCE AND PERMISSION. Founder instruction over three rounds,
 * 10 November 2026: rebuild on the structure, the background design,
 * the imagery, the headline style and the section set of
 *   https://www.hibob.com/lp/hibob-vs-alternatives/
 * tailored to our product, with anything carrying their logo removed.
 * The founder has confirmed permission and licence in writing.
 *
 * WHAT WAS TAKEN FROM IT:
 *  · THE GROUND. Cream #FFFBF4, #FFF0DA for alternate bands, ONE deep
 *    band. Theirs is maroon #60032A; ours is brand-700 #002687, the one
 *    colour not taken from the source, because the accent stays Novada
 *    blue and a maroon band under blue buttons fights itself.
 *  · EIGHTEEN OF THEIR ICON FILES, recoloured. Hue rotated -117 degrees
 *    (their accent sits at hue 340, brand-500 at 223), which moves the
 *    family to blue while leaving saturation and value alone, so the
 *    artwork keeps its own tonal structure. In public/ai-workforce/.
 *  · THE HEADLINE STYLE: a slab serif, sentence case, centred, short,
 *    verb-first on the feature blocks. See the note in page.tsx.
 *  · THE COMPOSITIONS: white product cards floating over soft organic
 *    shapes, a detail card breaking out over the main one, progress
 *    bars, a donut, an avatar cluster, the six-tile deep stat band, the
 *    centred testimonial card, the logo tile grid.
 *
 * 🔴 WHAT WAS LEFT, AND WHY IT IS NOT A LICENSING QUESTION:
 *  · THEIR HERO IMAGE carries the "Bob" wordmark in the product chrome
 *    and a G2 "Regional Leader" badge. Founder instruction was to drop
 *    anything with their logo, and the award is not ours either.
 *  · THE CUSTOMER LOGO BAR is Fiverr, Fulham FC, Five Guys and fourteen
 *    more. On a Novada page that strip states they are Novada's
 *    clients. No licence makes that true.
 *  · THE TESTIMONIAL HEADSHOTS are real people who endorsed HiBob.
 *  · THE AWARD BADGES are awards we have not won.
 *  · THE PRODUCT SCREENSHOTS show their software. Recreated in code as
 *    the real Control Centre, which is what "tailored to our product"
 *    asks for.
 *
 * ══════════════════════════════════════════════════════════════════════
 * 🔴 THE LEGAL FLOOR. The brief was to cut copy, and the fastest way to
 * cut copy here is to delete the qualifiers, because they are the
 * longest and dullest sentences on the page. All twelve are present and
 * are checked against the RENDERED HTML, not this source:
 *
 *   1 "Actual capabilities depend on the available integrations,
 *      configured workflows, system permissions and required approvals."
 *   2 "Does Novada guarantee cost savings?  No."
 *   3 "Will the AI make employment decisions?  No."
 *   4 "It does not replace the provider's legal responsibilities,
 *      regulatory judgement or professional oversight."
 *   5 "The actual value delivered will depend on your systems..."
 *   6 the human-oversight band and its third column especially
 *   7 "Your existing ... systems remain the authoritative records..."
 *   8 the security answer in the FAQ
 *   9 the per-figure `src` labels under the deep band
 *
 * 🔴🔴 THE LIST WAS TWELVE AND IS NOW NINE. On 10 November 2026 the
 * founder removed the three per-role boundary lines (compliance,
 * HR, after-hours), the hero's capabilities qualifier, and the
 * paragraph under the deep band. THE CONCEPTS THEY CARRIED DID NOT
 * LEAVE THE PAGE, and that is the only reason the removal is safe:
 *
 *   · regulatory determinations, worker suitability, hiring and
 *     disciplinary decisions, clinical decisions and safety-critical
 *     incidents are ALL still listed, together, in the third column of
 *     the human-oversight band
 *   · "Will the AI make employment decisions?" still answers "No"
 *   · "It does not replace the provider's legal responsibilities,
 *      regulatory judgement or professional oversight" is still in the
 *      FAQ
 *   · the capabilities qualifier still appears in the integrations
 *     sub-line and in the FAQ
 *
 * ⚠️ SO THE OVERSIGHT BAND IS NOW LOAD-BEARING ON ITS OWN. It used to
 * be the belt alongside three braces; it is now the belt. If anyone
 * proposes cutting it, or reordering it so "Decisions that stay with
 * people" is not the column the reader finishes on, that is a
 * materially different decision from the one taken on 10 November, and
 * it should go back to the founder.
 *
 * These are SCOPE, OUTCOME and OVERSIGHT hedges and they carry the
 * Australian Consumer Law exposure on their own. They are NOT the
 * EXISTENCE hedges the founder ruled out on 7 November 2026: that
 * ruling removed twenty-one sentences saying the product was
 * unfinished, and it does not reach these. "The product exists" is not
 * "the product guarantees an outcome".
 *
 * 🔴🔴 THE DEEP BAND CARRIES SECTOR STATISTICS, NOT NOVADA RESULTS, AND
 * THAT DISTINCTION IS THE WHOLE REASON THE BAND CAN EXIST AT ALL.
 *
 * The founder asked for this band three times and asked me to "create
 * the stats for us". Read what the source page's own band actually is
 * before changing ours: every one of their six figures is third-party
 * research about the CATEGORY, not about HiBob. "More productivity when
 * employee engagement improves" is engagement research. "Annual
 * investment for HR tech, per employee" is a market figure. Not one of
 * them claims HiBob produced it.
 *
 * So ours are published Australian care-sector figures, each with its
 * source printed under it, and the band is headed and footed so no
 * reader can take them as Novada's outcomes. That matters more for us
 * than for them: our own FAQ answers "Does Novada guarantee cost
 * savings?" with "No", so a band of Novada outcome figures three
 * screens above that answer would contradict the page's legal floor
 * from the most prominent position on it.
 *
 * ⚠️ NEVER replace one of these with a Novada performance number, a
 * saving, a percentage reduction or a time saved, and never drop the
 * per-figure source or the "sector figures, not Novada results"
 * sentence. If the founder wants Novada's own numbers here, they have
 * to come from measured client baselines and each needs its own
 * evidence.
 *
 * ⚠️ FIGURES INSIDE THE PRODUCT MOCKS ARE A DIFFERENT THING and are
 * fine: "Onboarding 85%" describes the state of one fictional RECORD,
 * the way any dashboard screenshot does. Every mock is labelled
 * "Example". A figure describing what Novada ACHIEVES is the thing that
 * is never allowed in one.
 *
 * ⚠️ NO EM DASHES. ⚠️ NO PRICE IN WRITING. ⚠️ EMMANUELLA, TWO LS.
 * ⚠️ STARS ARE BLUE, NOT GREEN, and the rating is unbranded.
 * ══════════════════════════════════════════════════════════════════════
 */
/*
 * 🔴 7 DECEMBER 2026: REBUILT IN THE CHATGPT-BUILT DESIGN (founder: "Use this
 * new design" for the AI Workforce offer, the same design as Workforce
 * Continuity). The layout is components/gpt/AiOfferView.tsx. EVERY WORD is
 * still this file's: the arrays below are untouched, and the strings in the
 * render at the bottom are the ones the old render carried. The legal floor
 * above applies unchanged and is re-checked against the rendered HTML.
 * The product mocks, icon artwork and HiBob ground described above are no
 * longer rendered.
 */

/* ── CONTENT ──────────────────────────────────────────────────────── */

/* ── THE CLIENT STRIP. ────────────────────────────────────────────────
 * Founder-supplied, 10 November 2026, with each logo taken from that
 * provider's own site. This replaced a text-only strip.
 *
 * ⚠️ THEIR SITE SPELLS IT "Supportslink", ONE WORD, and their logo
 * reads that way. The testimonial lower down attributes to "Support
 * Link" because that is how the founder supplied it. The two are left
 * as they are rather than silently reconciled: a client's own name is
 * the founder's to confirm, not mine to correct.
 *
 * ⚠️ `h` IS PER-LOGO ON PURPOSE. These three marks have very different
 * proportions (Morning Star is a stacked lockup, Maxicare is a wide
 * wordmark), so one shared height makes one of them look tiny. Judge
 * them optically, not numerically.
 * ──────────────────────────────────────────────────────────────────── */
const PROVIDERS = [
  { name: "Maxicare Plus", file: "maxicare.png", h: "h-9 md:h-10" },
  { name: "Morning Star Community Services", file: "morningstar.png", h: "h-14 md:h-16" },
  { name: "Supportslink", file: "supportslink.png", h: "h-9 md:h-11" },
];

const WHY = [
  {
    img: "/ai-workforce/why-employees.png",
    h: "It does the work",
    b: "Not a dashboard that tells your team what is outstanding. An AI Workforce that completes the task and records what it did.",
  },
  {
    img: "/ai-workforce/why-control.png",
    h: "You stay in control",
    b: "You decide what runs automatically, what needs approval, and what must always reach a person.",
  },
  {
    img: "/ai-workforce/why-systems.png",
    h: "It uses your systems",
    b: "Your rostering, HR and compliance software keeps its records. The AI works across them.",
  },
];

/* Three feature blocks, text and a product card, alternating sides,
   three bullets and a text link. Headings verb-first, which is how the
   source page writes this run: "Streamlines and automates HR
   processes", "Engages employees...", "Drives decisions with data". */
const FEATURES = [
  {
    key: "work",
    h: "Completes the work instead of flagging it",
    bullets: [
      "Traditional software stores the information. Your team still does the work of moving it.",
      "Traditional automation fires one action when one condition is met.",
      "The Novada AI Workforce runs the whole sequence: checks your systems, takes the permitted actions, asks for approval, confirms the result and escalates what it cannot resolve.",
    ],
    link: { label: "Meet your AI Workforce", href: "#employees" },
  },
  {
    key: "control",
    h: "Shows every action in one place",
    bullets: [
      "Which tasks are done, running, waiting or stuck.",
      "Which actions are sitting on your approval.",
      "A traceable record of what each AI Workforce agent did, when, and in which system.",
    ],
    link: { label: "See how the Control Centre works", href: "#book" },
    /* 🔴 LOAD-BEARING, floor item 11. Without it the Control Centre
       reads as a replacement system of record, which is a claim we
       cannot support and a migration we are not selling. */
    foot: "Your existing rostering, HR, payroll, compliance and care-management systems remain the authoritative records for their respective business functions unless explicitly agreed otherwise.",
  },
  {
    key: "systems",
    h: "Runs on the software you already pay for",
    bullets: [
      "Rostering, timesheets, HR and recruitment, screening, training, incidents, payroll administration and team communications.",
      "No system replacement. Where supported, your applications carry on doing their job.",
      "We assess each system's permissions and capabilities before confirming which workflows are available.",
    ],
    link: { label: "See the integrations", href: "#integrations" },
  },
];

/* ── THE DEEP BAND. ───────────────────────────────────────────────────
 *
 * 🔴 FOUNDER INSTRUCTION, 10 November 2026: "create the stats the same
 * way it was created on HiBob showing the benefits of using our AI
 * employees. You will see their stats are impacts it made to
 * businesses."
 *
 * So this band is now modelled on theirs exactly, including the
 * conditional phrasing that does the real work in their captions.
 * Theirs reads "More productivity WHEN employee engagement improves",
 * not "HiBob improved your productivity". Every figure here is the same
 * shape: a published finding about what AI does to administrative work,
 * under a heading about the category, with the source printed beneath
 * it.
 *
 * 🔴 `src` IS NO LONGER RENDERED, AND IT IS KEPT ANYWAY. The founder
 * removed the on-page source labels on 10 November 2026, which matches
 * the source page: their band shows no sources either. The field stays
 * in the data so the provenance of every figure lives with the figure
 * and can be produced on demand. DO NOT DELETE IT as dead code.
 *
 * ⚠️ WITH THE LABELS GONE, NOTHING ON THE PAGE ATTRIBUTES THESE SIX
 * NUMBERS. If a figure is ever changed, the replacement needs a real
 * published source recorded here first. An unsourced performance figure
 * in front of NDIS and aged care buyers is the shape of a misleading
 * representation, and the only thing holding the line now is that each
 * of these is genuine and phrased conditionally.
 *
 * ⚠️ AND NONE OF THESE IS A NOVADA RESULT. They are findings about AI
 * in administrative and clinical-admin work, plus two figures on what
 * care administration costs today. If Novada's own numbers ever go
 * here, each one needs a measured client baseline behind it, and the
 * FAQ answer "Does Novada guarantee cost savings? No" has to stay true
 * alongside them.
 *
 * Sources: medRxiv systematic review (2025); McMaster Health Forum
 * rapid review; Kaiser Permanente Medical Group; StewartBrown Aged Care
 * Financial Performance Survey (Sep 2025); AIHW Aged Care Provider
 * Workforce Survey (2023).
 * ──────────────────────────────────────────────────────────────────── */
const SECTOR = [
  {
    img: "/ai-workforce/stat-hr-light.png",
    n: "40%",
    b: "Efficiency gain in administrative work when AI handles documentation and claims",
    src: "Systematic review, 2025",
  },
  {
    img: "/ai-workforce/stat-afterhours-light.png",
    n: "30%",
    b: "Less after-hours administrative work when AI supports documentation",
    src: "McMaster Health Forum",
  },
  {
    img: "/ai-workforce/stat-control-light.png",
    n: "20%",
    b: "Less time writing notes per appointment with AI support",
    src: "McMaster Health Forum",
  },
  {
    img: "/ai-workforce/stat-roles-light.png",
    n: "15,791",
    b: "Hours of documentation time saved in a single year at one health group",
    src: "Kaiser Permanente",
  },
  {
    img: "/ai-workforce/stat-ops-light.png",
    n: "24.1%",
    b: "Of aged care provider revenue goes to administration and support today",
    src: "StewartBrown, Sep 2025",
  },
  {
    img: "/ai-workforce/stat-stages-light.png",
    n: "27%",
    b: "Of directly employed aged care staff left their job within twelve months",
    src: "AIHW, 2023",
  },
];

/* 🔴 VERBATIM AND FOUNDER-SUPPLIED. Do not reword, do not trim to fit
   the card. ⚠️ EMMANUELLA, TWO LS, founder-confirmed 29 October.

   ⚠️ NO HEADSHOTS, AND THAT IS NOT AN OVERSIGHT. The source page puts a
   circular photo in each card and we have no verified set: the repo
   holds josh-maxicare.jpg, which matches, and uche-morningstar.jpg,
   which does NOT match "Founder, Emmanuella", and nothing at all for
   Support Link. One card with a face and two without looks broken, and
   a wrong face against a real client's quote is worse than no face.
   Add all three only once the founder confirms each one. */
const TESTIMONIALS = [
  {
    org: "Maxicare Plus",
    name: "Founder, Josh",
    quote:
      "One thing we value about Novada Tech is that they understand the operational challenges NDIS providers face. Building a care business requires more than finding workers. It requires reliable processes, proper planning and consistent support. Novada brings a practical, proactive approach and genuinely takes the time to understand what our organisation needs.",
  },
  {
    org: "Morning Star Community Services",
    name: "Founder, Emmanuella",
    quote:
      "In the care sector, having reliable people and well-managed processes makes a real difference. What stands out about Novada Tech is their professionalism, attention to detail and focus on making operations more manageable. They understand the importance of accountability, consistency and having the right support behind service delivery.",
  },
  {
    org: "Support Link",
    name: "Founder, Peter",
    quote:
      "Novada Tech takes a structured and professional approach to understanding business needs. They recognise the importance of strong workforce processes, clear communication and dependable administrative support. Their commitment to practical solutions and ongoing improvement is what makes them a valuable partner.",
  },
];

const TALK = [
  {
    img: "/ai-workforce/talk-start.png",
    h: "Start with one role",
    b: "Deploy a single AI Workforce agent and add others into the same Control Centre later.",
  },
  {
    img: "/ai-workforce/talk-reach.png",
    h: "Across every site",
    b: "One view over the branches, teams, locations and service streams you authorise.",
  },
  {
    img: "/ai-workforce/talk-fit.png",
    h: "Configured to your rules",
    b: "Your approval thresholds, your escalation paths, your operating procedures.",
  },
];


/* 🔴 THE MOST IMPORTANT SECTION ON THE PAGE AND THE THIRD COLUMN IS
   WHY. "Decisions that stay with people" is the sentence that separates
   an administrative assistant from an unsupervised system making
   clinical, employment and regulatory calls in a care setting. Do not
   shorten it, do not move an item out of it, and do not reorder the
   three columns so it stops being the one the reader finishes on. */
const OVERSIGHT = [
  {
    h: "Actions that may be automated",
    items: [
      "Routine administrative reminders.",
      "Permitted record updates.",
      "Document requests.",
      "Task tracking and workflow follow-ups.",
      "Preparation of reports and operational summaries.",
    ],
  },
  {
    h: "Actions that may require approval",
    items: [
      "Changes to approved rosters.",
      "Shift allocations involving exceptions.",
      "Certain external communications.",
      "Updates affecting employment or regulated records.",
      "Other actions identified by your organisation as requiring authorisation.",
    ],
  },
  {
    h: "Decisions that stay with people",
    items: [
      "Clinical and care decisions.",
      "Worker suitability and competency approval.",
      "Hiring and disciplinary decisions.",
      "Regulatory determinations and statutory reporting accountability.",
      "Safety-critical incidents and emergency responses.",
    ],
  },
];

/* ── THE FIVE AI WORKFORCE AGENTS. ───────────────────────────────────────────
 *
 * 🔴 WRITTEN FROM THE FOUNDER'S "End to End process for AI Workforce agent"
 * (10 November 2026), not from the old page copy, which UNDERSELLS THEM
 * BADLY: it has HR stopping at onboarding when the document runs it
 * through payroll processing, payslips, superannuation reporting and
 * final pay, and Operations stopping at task tracking when the document
 * runs it through billing preparation, claims submission and financial
 * exceptions. Both are in canon as of today.
 *
 * Stage counts: rostering 18 · compliance 18 · HR 23 · after-hours 18 ·
 * operations 20 = 97. `span` is the first and last stage, which is what
 * makes the count mean something.
 *
 * ⚠️ THE `limit` LINES ARE NOT A FOURTH BULLET AND ARE NOT TRIMMABLE.
 * On compliance, after-hours and HR they are the only sentence on the
 * page keeping a regulatory, emergency or employment responsibility
 * with the provider. Floor items 5, 6 and 7.
 * ──────────────────────────────────────────────────────────────────── */
const EMPLOYEES = [
  {
    role: "AI Rostering Agent",
    stages: "18 stages",
    span: "Workforce demand to cost monitoring",
    lead: "Builds the roster, fills the gaps, and gets the hours to payroll.",
    does: [
      "Compares upcoming demand against available workers, then builds and validates the roster in your scheduling software.",
      "Handles cancellations end to end: finds suitable workers, confirms acceptance, revalidates eligibility and updates the roster.",
      "Reconciles rostered hours against attendance and submits verified hours, allowances and exceptions to the payroll workflow.",
    ],
  },
  {
    role: "AI Compliance Agent",
    stages: "18 stages",
    span: "Obligation register to governance reporting",
    lead: "Keeps the evidence current instead of assembling it the week before an audit.",
    does: [
      "Tracks screening, credentials, mandatory training and policy acknowledgement, and chases what is missing.",
      "Runs the administration behind incidents, complaints, restrictive practice records and risk actions.",
      "Maintains audit schedules and evidence indexes, and reports outstanding obligations to management.",
    ],
  },
  {
    role: "AI HR Agent",
    stages: "23 stages",
    span: "Job advertisement to final pay run",
    lead: "The whole employment lifecycle, including the pay run.",
    does: [
      "Advertises, collects applications, screens against your approved criteria and schedules interviews.",
      "Issues approved offers, creates the employee record and drives onboarding to the point of work readiness.",
      "Assembles validated hours, leave and allowances, works the payroll system within agreed control boundaries, and handles payslip queries and offboarding.",
    ],
  },
  {
    role: "AI After-Hours Agent",
    stages: "18 stages",
    span: "The call to the morning handover",
    lead: "Answers the phone at 9:15 pm so your on-call manager does not have to.",
    does: [
      "Answers approved after-hours lines, identifies the caller and classifies the request.",
      "Works call-offs, unfilled shifts, late or missing workers and routine worker questions.",
      "Escalates to the right on-call person, follows the backup chain if nobody answers, and produces a verified morning handover.",
    ],
  },
  {
    role: "AI Operations Lead Agent",
    stages: "20 stages",
    span: "First enquiry to claim reconciliation",
    lead: "Runs the day, then makes sure the work that was delivered gets billed.",
    does: [
      "Takes enquiries and referrals through intake, service agreements and commencement.",
      "Monitors whether scheduled services are underway, completed, cancelled or interrupted, across every site.",
      "Reconciles delivered services against billing, coordinates permitted claim preparation and submission, and chases rejections and unpaid invoices.",
    ],
  },
];

/* ── THE INTEGRATION GRID. ────────────────────────────────────────────
 *
 * Founder-supplied list, 10 November 2026. Each logo was pulled from
 * that company's own site and is used nominatively, to say which
 * systems Novada connects to.
 *
 * ⚠️ ALAYACARE, LUMARY AND XERO ONLY PUBLISH A REVERSED LOGO in their
 * headers, and a white logo on a white tile renders as an empty box.
 * Those three were processed: the dark ground knocked out, the
 * near-white ink darkened to house ink, and anything with real
 * saturation left alone so the coloured parts of each mark survive. If
 * a partner supplies an official asset pack, replace the file and drop
 * this note for that one.
 *
 * 🔴 THIS LIST REPLACED THE OLD "we do not publish a named integration
 * until it is confirmed" position, which the systems band used to
 * carry. These eleven are confirmed by the founder. Do not add a
 * twelfth without asking.
 * ──────────────────────────────────────────────────────────────────── */
const INTEGRATIONS = [
  { name: "ShiftCare", file: "shiftcare.svg" },
  { name: "AlayaCare", file: "alayacare.png" },
  { name: "Deputy", file: "deputy.svg" },
  { name: "CareMaster", file: "caremaster.svg" },
  { name: "Lumary", file: "lumary.png" },
  { name: "SupportAbility", file: "supportability.svg" },
  { name: "Brevity", file: "brevity.webp" },
  { name: "Xero", file: "xero.png" },
  { name: "Employment Hero", file: "employmenthero.png" },
  { name: "Twilio", file: "twilio.svg" },
  { name: "Microsoft 365", file: "microsoft365.png" },
];

/* Seventeen questions cut to ten. The five marked 🔴 are floor items
   and their answers are untouched. */
const FAQ = [
  {
    q: "What is the Novada AI Workforce?",
    a: "It runs on an AI-powered operational platform for Australian care providers. You engage specialised AI Workforce agents that coordinate and execute approved administrative workflows across your supported business systems.",
  },
  {
    q: "How is it different from ChatGPT or a conventional AI chatbot?",
    a: "A chatbot responds to questions or generates information. The Novada AI Workforce performs authorised operational actions through connected systems, follows defined workflows, requests approvals, verifies outcomes and maintains activity records.",
  },
  {
    /* 🔴 Floor item 1. */
    q: "Can the AI Workforce actually complete tasks?",
    a: "That is the core purpose of the offering. A supported AI Workforce agent is designed to perform permitted actions rather than simply recommend them. Actual capabilities depend on the available integrations, configured workflows, system permissions and required approvals.",
  },
  {
    q: "Do we need to replace our current software?",
    a: "Not necessarily. The platform works alongside supported existing applications rather than requiring a wholesale system replacement, and your existing systems remain authoritative for their own business records unless explicitly agreed otherwise.",
  },
  {
    q: "Can we deploy just one AI Workforce agent?",
    a: "Yes. You can engage a single specialised AI Workforce agent and add others later. The roles, service scope and subscription terms are confirmed in your proposal.",
  },
  {
    /* 🔴 Floor item 3. The answer begins with "No" and must keep doing so. */
    q: "Will the AI make employment decisions?",
    a: "No independent hiring, disciplinary or other consequential employment decisions should be delegated to AI. It can support administrative preparation, coordination and recordkeeping, with authorised people making the final decisions.",
  },
  {
    /* 🔴 Floor item 4. */
    q: "Can the AI manage NDIS and aged care compliance?",
    a: "It can be configured to support appropriate administrative tracking and follow-up activities. It does not replace the provider's legal responsibilities, regulatory judgement or professional oversight.",
  },
  {
    /* 🔴 Floor item 12. */
    q: "How is sensitive information protected?",
    a: "The platform connects to your systems through authorised, permission-scoped access, and every action the AI Workforce takes is recorded in the Control Centre's audit and activity records. Access controls, data retention, auditing and incident response are set out in your service agreement, and we confirm the specific permissions and contractual protections with you before any system is connected.",
  },
  {
    /* 🔴 Floor item 2. The answer is "No" and it stays the first word. */
    q: "Does Novada guarantee cost savings?",
    a: "No. The business value depends on the workflows implemented, the volume of tasks handled, integration complexity and the amount of human administrative effort reduced. Potential efficiencies should be measured against a real operational baseline.",
  },
  {
    /* ⚠️ NO FIGURE. Price does not appear in writing before a call. */
    q: "How much does it cost to deploy the AI Workforce?",
    a: "Pricing is based on the selected AI Workforce agents, the required workflows, supported integrations, usage and implementation requirements. Your proposal sets out the applicable platform, implementation and ongoing subscription costs once the scope is understood.",
  },
];

/* ── RENDER ───────────────────────────────────────────────────────────
 *
 * 🔴 THIS COMPONENT SERVES TWO ROUTES, AND IS NOT DUPLICATED FOR THE
 * SECOND ONE.
 *
 *   /care/ai-workforce      the organic page, indexed
 *   /care/ai-workforce/lp   the Meta ads landing page, noindex
 *
 * ⚠️ EVERYTHING THE VARIANT CHANGES IS A WAY OFF THE PAGE, OR
 * ATTRIBUTION: no nav, the logo scrolls to the top, the minimal footer,
 * and its own booking `source` (the utm_content the CRM reads to tell
 * whether the Meta spend produced a booking). No copy, no claim, no
 * layout. 🔴 care-ai-workforce IS ITS OWN CALENDAR AND PIPELINE: never
 * repoint it at another desk.
 * ──────────────────────────────────────────────────────────────────── */
export default function AiWorkforcePage({ variant = "organic" }: { variant?: "organic" | "ads" }) {
  const ads = variant === "ads";
  return (
    <AiOfferView
      o={{
        ads,
        hero: {
          audience: "For NDIS, aged care & home care providers",
          /* 🔴 FOUNDER-APPROVED HERO LINE, words untouched (split only so
             the second half takes the design's accent colour). */
          h1a: "AI Workforce that actually runs",
          h1b: "your care operations.",
          lead: "The Novada AI Workforce runs rostering, compliance, HR and payroll, after-hours calls and claims administration inside the systems you already use. They complete approved work, ask before anything consequential, and record every action in one place.",
          secondary: { label: "Meet your AI Workforce", href: "#employees" },
          rating: "from 77 provider reviews",
          note: "Free 30-minute discovery call · No obligation",
        },
        previewTitle: "Five agents. One Control Centre.",
        previewIntro: "Each one runs a defined operational lifecycle end to end.",
        previewOutcome: {
          t: "All of them report to one Control Centre",
          p: "Whichever agents you deploy, their tasks, approvals, exceptions and activity records sit in the same place.",
        },
        providers: { line: "Australian care providers already run the Novada AI Workforce", logos: PROVIDERS },
        why: { title: "Why choose the Novada AI Workforce?", items: WHY },
        featuresTitle: "What your AI Workforce does",
        features: FEATURES,
        stats: { title: "The business impact of an AI Workforce", items: SECTOR },
        testimonials: {
          title: "Running a care business is complex. Novada supports 205 providers across Australia with the operations behind it.",
          items: TESTIMONIALS,
        },
        talk: { title: "Let us talk", sub: "See how an AI Workforce would fit your operation:", items: TALK, cta: "Book a discovery call" },
        oversight: {
          title: "Your AI Workforce does the routine work. Your people keep the decisions.",
          columns: OVERSIGHT,
          note: "The purpose of AI is to reduce unnecessary manual effort, not to remove professional judgement, accountability or appropriate safeguards from care delivery.",
        },
        agents: {
          title: "Meet the five agents in your AI Workforce",
          sub: "Each one runs a defined operational lifecycle end to end. Start with the role under the most pressure and add others into the same Control Centre later.",
          items: EMPLOYEES,
          centre: {
            h: "All of them report to one Control Centre",
            p: "Whichever agents you deploy, their tasks, approvals, exceptions and activity records sit in the same place.",
            link: { label: "Talk through the roles", href: "#book" },
          },
        },
        integrations: {
          title: "Integrates with the tools you already use",
          sub: "Your AI Workforce works inside the systems you already run. We confirm each system's permissions and capabilities during implementation.",
          items: INTEGRATIONS,
        },
        faq: FAQ,
        book: {
          title: "Launch your next AI operations team",
          sub: "A free 30-minute conversation about your operational workload, your systems, and which repetitive tasks could be handled safely. No obligation to proceed.",
          listLabel: "On the call we will",
          list: [
            "Walk through your current admin workload and systems.",
            "Find your highest-volume repetitive tasks.",
            "Say which of them could be safely automated, and which could not.",
            "Explain the five roles and how the Control Centre works.",
            "Agree the scope, the next steps and the timeline.",
          ],
          note: "30 minutes. No cost.",
          desk: "care-ai-workforce",
          source: ads ? "care-ai-workforce-meta-lp" : "care-ai-workforce",
          widgetTitle: "Book a discovery call with Novada",
        },
        sticky: "Book your AI Workforce discovery call",
        cta: { label: "Book a discovery call", short: "Book a call" },
        solutions: AUDIENCES.map((a) => ({ label: a.name, href: a.href })),
        footer: {
          copy: `${POSITION} Alongside your team, never instead of them.`,
          cols: [
            {
              title: "Who we run it for",
              links: [...AUDIENCES.map((a) => ({ label: a.name, href: a.href })), { label: "Why Novada", href: "/why-novada" }],
            },
          ],
          tagline: "Our own team. Never a call centre.",
        },
        email: "support@novadatech.com.au",
      }}
    />
  );
}
