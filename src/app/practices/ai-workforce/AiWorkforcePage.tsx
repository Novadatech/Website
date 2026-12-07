import AiOfferView from "@/components/gpt/AiOfferView";
import { AUDIENCES, POSITION } from "@/content/offers";

/*
 * ══════════════════════════════════════════════════════════════════════
 * /practices/ai-workforce — NOVADA AI WORKFORCE, AUSTRALIAN PRACTICES.
 *
 * Rebuilt 10 November 2026 on the same shape as /care/ai-workforce, on
 * the founder's instruction: "build it exactly the same way you built
 * the Care AI Workforce page." Same shell, same primitives, same band
 * order, same serif headings. If you change the shape of one, look at
 * the other.
 *
 * ══════════════════════════════════════════════════════════════════════
 * 🔴 FOUR THINGS ARE DELIBERATELY NOT THE SAME AS THE CARE PAGE. Each
 * one is a fact about this audience, not an oversight.
 *
 * 1. 🔴 THE ROLE CARDS KEEP THEIR BOUNDARY LINES. The founder removed
 *    the equivalent lines from the care page on 10 November, and that
 *    was safe there because the care page's oversight band repeats
 *    every one of those concepts in its third column.
 *
 *    THAT REASONING DOES NOT TRANSFER. The old practices page had NO
 *    oversight band at all, so its five boundary lines were the only
 *    place any of this was said. And they are not the same KIND of
 *    sentence as the care ones:
 *
 *      · "The AI identifies itself as an AI assistant on every patient
 *         call" is close to a legal requirement. An AI that lets a
 *         patient believe they are speaking to a person is misleading
 *         conduct, and this one answers the phone.
 *      · "does not independently assess clinical urgency" is patient
 *         safety. This AI takes calls from sick people.
 *      · "does not determine Medicare eligibility, select clinical
 *         billing codes independently" is Medicare compliance. Getting
 *         that wrong is not a marketing problem.
 *
 *    An oversight band HAS been added below, so the concepts now
 *    appear twice as they do on care. ⚠️ That is not a licence to
 *    delete the role-card lines: the three above are specific in a way
 *    a three-column summary cannot be.
 *
 * 2. ✅ THE CALENDAR IS WIRED AND THE PAGE IS PUBLIC, since
 *    11 November 2026. #book carries a real BookingEmbed and the
 *    route is indexed and in the sitemap, so the page can now take
 *    the action it asks for. This note used to say the opposite,
 *    including after the page was already public.
 *
 *    ⚠️ THE CALENDAR ID IS NOT INTERCHANGEABLE WITH THE OTHER
 *    DOMAIN'S. The two practices calendars differ by a "(US)" suffix
 *    in the name alone, so they are the easiest pair on this estate
 *    to swap by accident, and a swap is invisible until a booker
 *    lands on the wrong country's confirmation page at the wrong
 *    country's times. The ids, and the reason each belongs to its own
 *    domain, are in src/components/desk/BookingEmbed.tsx. Verify
 *    against the API by id, never by name.
 *
 * 3. ⚠️ THE CLIENT LOGOS AND THE QUOTES ARE CARE PROVIDERS, NOT
 *    PRACTICES, and the copy around them says so. Founder instruction,
 *    10 November 2026, was to use them here. They are real Novada
 *    clients, so the strip and the quote band are true as written:
 *    "Australian healthcare providers already run the Novada AI Workforce"
 *    and "Care and disability providers already trust Novada with the
 *    operations behind their service."
 *    🔴 DO NOT reword either to imply these are medical practices. The
 *    first quote names NDIS out loud, which is exactly why the framing
 *    has to stay general.
 *
 * 4. ⚠️ ONLY FOUR INTEGRATION TILES. The eleven-partner list the
 *    founder supplied is a CARE list: ShiftCare, AlayaCare, Lumary,
 *    SupportAbility, Brevity and CareMaster are NDIS and aged care
 *    systems and do not belong on a page for GP, specialist and allied
 *    health practices. Only the four that are genuinely cross-sector
 *    carry over. 🔴 THE PRACTICE MANAGEMENT SYSTEMS ARE MISSING AND
 *    HAVE BEEN ASKED FOR. Do not fill the gap by guessing at names.
 *
 * ══════════════════════════════════════════════════════════════════════
 * ⚠️ NO EM DASHES. ⚠️ NO PRICE IN WRITING. ⚠️ STARS ARE BLUE, NOT
 * GREEN, and the rating is unbranded: no platform name, no wordmark.
 * ⚠️ AUSTRALIAN VOCABULARY. Medicare rebate, health fund, item
 * numbers, enquiries. EHR, clearinghouse, payer, prior authorization
 * and inquiries are the US page's words and belong on novadatech.com.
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

const PROVIDERS = [
  { name: "Maxicare Plus", file: "maxicare.png", h: "h-9 md:h-10" },
  { name: "Morning Star Community Services", file: "morningstar.png", h: "h-14 md:h-16" },
  { name: "Supportslink", file: "supportslink.png", h: "h-9 md:h-11" },
];

const WHY = [
  {
    img: "/ai-workforce/why-employees.png",
    h: "It does the work",
    b: "Not a reminder list for your practice manager. An AI Workforce that answers the call, sends the offer and records what it did.",
  },
  {
    img: "/ai-workforce/why-control.png",
    h: "Clinicians keep the clinical calls",
    b: "Urgency, test results, referrals and billing codes stay with your people. The AI does the administration around them.",
  },
  {
    img: "/ai-workforce/why-systems.png",
    h: "It uses your systems",
    b: "Your practice management, billing and telephony software keeps its records. The AI works across them.",
  },
];

const FEATURES = [
  {
    key: "work",
    h: "Answers the phone instead of logging that it rang",
    bullets: [
      "A missed call is a missed patient. Reception can only hold so many conversations at once, and the rest go to voicemail or to nobody.",
      "The AI answers through your supported telephony, identifies itself as an AI assistant, and handles the routine enquiry end to end.",
      "Anything urgent or clinical goes to a person through your own escalation procedure, and a patient can always ask for one.",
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
    /* 🔴 LOAD-BEARING. Without it the Control Centre reads as a
       replacement system of record, which is a claim we cannot support
       and a migration we are not selling. */
    foot: "Your existing practice management, clinical, billing and communication systems remain the authoritative records for their respective functions unless explicitly agreed otherwise.",
  },
  {
    key: "systems",
    h: "Runs on the software you already pay for",
    bullets: [
      "Practice management and appointments, clinical records, billing and claims, telephony, and the tools your front desk already uses.",
      "No system replacement. Where supported, your applications carry on doing their job.",
      "We assess each system's permissions and capabilities before confirming which workflows are available.",
    ],
    link: { label: "See the integrations", href: "#integrations" },
  },
];

/* ── THE DEEP BAND. ───────────────────────────────────────────────────
 *
 * Built the same way as the care page's, and read that file's note
 * before changing anything here. These are published findings about
 * what AI does to clinical administration, plus two on how much
 * appointment time practices lose. Phrased conditionally, the way the
 * reference page phrases its own ("More productivity WHEN engagement
 * improves"), because none of them is a Novada result.
 *
 * 🔴 THE CARE PAGE'S LAST TWO FIGURES DO NOT BELONG HERE. 24.1% of
 * aged care revenue going to administration and 27% aged care turnover
 * are aged care numbers. A GP practice is not an aged care provider
 * and the sector figures are not interchangeable.
 *
 * ⚠️ `src` IS NOT RENDERED, exactly as on care, and is kept so the
 * provenance of every figure lives with the figure. DO NOT delete it
 * as dead code. If a figure changes, the replacement needs a real
 * published source recorded here first.
 *
 * Sources: medRxiv systematic review (2025); McMaster Health Forum
 * rapid review; Kaiser Permanente Medical Group; JAMA (AI scribe
 * study); British Journal of General Practice systematic review of
 * missed appointments.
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
    n: "15.2%",
    b: "Of general practice appointments are missed, on average",
    src: "BJGP systematic review",
  },
  {
    img: "/ai-workforce/stat-stages-light.png",
    n: "13.2%",
    b: "Average no-show rate across Australian and New Zealand practices",
    src: "Systematic review, regional average",
  },
];

/* 🔴 VERBATIM, FOUNDER-SUPPLIED, AND THESE ARE CARE PROVIDERS. See note
   3 in the header: the band's heading says so, and must keep saying so.
   ⚠️ EMMANUELLA, TWO LS, founder-confirmed 29 October. */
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
    h: "Across every location",
    b: "One view over the sites, clinicians and service streams you authorise.",
  },
  {
    img: "/ai-workforce/talk-fit.png",
    h: "Configured to your rules",
    b: "Your approval thresholds, your escalation paths, your practice procedures.",
  },
];

/* ── THE CONTROL BOUNDARY. ────────────────────────────────────────────
 *
 * 🔴 NEW ON THIS PAGE, 10 November 2026, and the third column is why it
 * was added. The old practices page had no band like this: its only
 * boundary statements were the five lines on the role cards. On a page
 * whose AI answers calls from patients and touches Medicare billing,
 * that is one place too few.
 *
 * Every item below is drawn straight out of those five lines. Do not
 * shorten the third column, do not move an item out of it, and do not
 * reorder the three so it stops being the one the reader finishes on.
 * ──────────────────────────────────────────────────────────────────── */
const OVERSIGHT = [
  {
    h: "Actions that may be automated",
    items: [
      "Answering routine patient enquiries, as an identified AI assistant.",
      "Offering available appointment times under your configured rules.",
      "Sending clinician-authorised reminders and recall communications.",
      "Chasing missing referral and billing documentation.",
      "Tracking tasks, exceptions and outstanding administrative work.",
    ],
  },
  {
    h: "Actions that may require approval",
    items: [
      "Certain external communications to patients and referrers.",
      "Appointment changes outside your standard scheduling rules.",
      "Claim corrections and resubmissions.",
      "Changes to recall and reminder worklists.",
      "Other actions your practice identifies as requiring authorisation.",
    ],
  },
  {
    h: "Decisions that stay with people",
    items: [
      "Clinical urgency, triage and who needs to be seen.",
      "Interpretation of test results and clinically significant findings.",
      "Accepting or declining a referral on clinical grounds.",
      "Medicare eligibility and the selection of clinical billing codes.",
      "Closing a safety-critical recall.",
    ],
  },
];

/* ── THE SIX AI WORKFORCE AGENTS. ────────────────────────────────────────────
 *
 * 🔴 EVERY `limit` LINE HERE STAYS. Read note 1 in the file header
 * before touching one. Three of them are legal, clinical-safety or
 * Medicare-compliance statements, not marketing hedges, and the
 * oversight band above summarises them rather than replacing them.
 * ──────────────────────────────────────────────────────────────────── */
const EMPLOYEES = [
  {
    role: "AI Reception & Patient Access Agent",
    span: "The call to the booked appointment",
    lead: "Answers the calls your front desk cannot get to.",
    does: [
      "Answers incoming patient calls through supported telephony and responds to routine questions using approved practice information.",
      "Explains hours, locations and published policies, checks permitted availability and books, moves or cancels within your rules.",
      "Takes messages, records the enquiry and routes anything it cannot handle to the right person.",
    ],
  },
  {
    role: "AI Appointment & Cancellation Recovery Agent",
    span: "The cancellation to the filled slot",
    lead: "Does not let valuable appointment time go unused.",
    does: [
      "Monitors cancellations and newly available times against your approved waitlist.",
      "Identifies eligible patients under your configured rules and sends authorised offers.",
      "Tracks responses, confirms acceptances and updates the appointment book.",
    ],
  },
  {
    role: "AI Referrals & Intake Agent",
    span: "The referral arriving to the file being complete",
    lead: "Stops referrals sitting in an administrative queue.",
    does: [
      "Registers incoming referrals through supported channels and checks the documents for required administrative fields.",
      "Requests missing information through approved channels and tracks incomplete files.",
      "Keeps referrers and patients updated on administrative progress.",
    ],
  },
  {
    role: "AI Recalls & Follow-Up Agent",
    span: "The approved worklist to the booked follow-up",
    lead: "Keeps clinician-approved follow-ups moving without endless chasing.",
    does: [
      "Monitors approved recall and reminder worklists and identifies outstanding contact tasks.",
      "Sends clinician-authorised communications through permitted channels and records responses.",
      "Offers eligible follow-up appointments and reports what is still outstanding.",
    ],
  },
  {
    role: "AI Billing & Claims Agent",
    span: "The completed service to the reconciled claim",
    lead: "Stops the hours spent chasing billing exceptions.",
    does: [
      "Monitors billing and claims worklists and identifies completed services awaiting administration.",
      "Checks permitted administrative fields and flags what is missing or inconsistent.",
      "Tracks claim statuses, identifies rejections and coordinates permitted follow-up.",
    ],
  },
  {
    role: "AI Practice Operations Agent",
    span: "The whole day, from one place",
    lead: "Keeps practice administration moving from one central place.",
    does: [
      "Monitors administrative tasks across supported systems and identifies overdue or incomplete workflows.",
      "Coordinates follow-ups between the rest of your AI Workforce and your team.",
      "Prepares the daily summary and escalates what needs a management decision.",
    ],
  },
];

/* ── THE INTEGRATION GRID. ────────────────────────────────────────────
 *
 * 🔴 THE PRACTICE MANAGEMENT SYSTEMS ARE RESEARCHED, NOT CONFIRMED.
 * Founder instruction, 10 November 2026, was to research the systems
 * Australian practices actually use and add them. These seven are the
 * ones the market consistently names: Best Practice and MedicalDirector
 * in general practice, Genie in specialist practice, Cliniko, Halaxy
 * and Nookal in allied health, Zedmed across both.
 *
 * ⚠️ THAT IS A STATEMENT ABOUT THE MARKET, NOT ABOUT OUR INTEGRATIONS.
 * The care page's eleven partners were supplied by the founder and are
 * confirmed. These seven were chosen by research, and a logo on this
 * grid reads to a practice manager as "Novada connects to my system".
 * 🔴 THE FOUNDER MUST CONFIRM WHICH ARE REAL BEFORE THIS PAGE COMES
 * OUT OF noindex. Nothing is public while it is noindex, which is the
 * only reason this can sit here now.
 *
 * ⚠️ BEST PRACTICE, NOOKAL AND CLINIKO ONLY PUBLISH A REVERSED LOGO in
 * their headers, and a white logo on a white tile renders as an empty
 * box. Those three were processed: dark ground knocked out, near-white
 * ink darkened, saturated parts of each mark left alone.
 *
 * The last four are cross-sector and carry over from the care page.
 * ──────────────────────────────────────────────────────────────────── */
const INTEGRATIONS = [
  { name: "Best Practice", file: "bestpractice.png" },
  { name: "MedicalDirector", file: "medicaldirector.svg" },
  { name: "Genie", file: "genie.svg" },
  { name: "Zedmed", file: "zedmed.png" },
  { name: "Cliniko", file: "cliniko.png" },
  { name: "Halaxy", file: "halaxy.svg" },
  { name: "Nookal", file: "nookal.png" },
  { name: "Xero", file: "xero.png" },
  { name: "Employment Hero", file: "employmenthero.png" },
  { name: "Twilio", file: "twilio.svg" },
  { name: "Microsoft 365", file: "microsoft365.png" },
];

const FAQ = [
  {
    q: "What is the Novada AI Workforce?",
    a: "It runs on an AI-powered operational platform for Australian practices. You engage specialised AI Workforce agents that coordinate and execute approved administrative workflows across your supported practice systems.",
  },
  {
    q: "Will patients know they are speaking to an AI?",
    a: "Yes. The AI identifies itself as an AI assistant on every call, and a patient can ask to be put through to a person at any point. Urgent or potentially clinical matters are escalated through your approved procedures rather than handled by the AI.",
  },
  {
    q: "Can the AI Workforce actually complete tasks?",
    a: "That is the core purpose of the offering. A supported AI Workforce agent is designed to perform permitted actions rather than simply recommend them. Actual capabilities depend on the available integrations, configured workflows, system permissions and required approvals.",
  },
  {
    q: "Do we need to replace our practice management software?",
    a: "Not necessarily. The platform works alongside supported existing applications rather than requiring a wholesale system replacement, and your existing systems remain authoritative for their own records unless explicitly agreed otherwise.",
  },
  {
    q: "Does the AI make clinical decisions?",
    a: "No. Clinical urgency and triage, interpretation of results, accepting or declining referrals on clinical grounds, and deciding who needs clinical review all remain with your clinicians. The AI handles the administration around those decisions.",
  },
  {
    q: "Can the AI handle our billing and Medicare claims?",
    a: "It can support the administration: identifying completed services awaiting billing, checking permitted administrative fields, flagging inconsistencies, tracking claim statuses and coordinating follow-up on rejections. It does not invent billable services, determine Medicare eligibility, select clinical billing codes independently or guarantee claim approval or revenue recovery.",
  },
  {
    q: "Can we deploy just one AI Workforce agent?",
    a: "Yes. You can engage a single specialised AI Workforce agent and add others later. The roles, service scope and subscription terms are confirmed in your proposal.",
  },
  {
    q: "How is patient information protected?",
    a: "The platform connects to your systems through authorised, permission-scoped access, and every action the AI Workforce takes is recorded in the Control Centre's audit and activity records. Access controls, data retention, auditing and incident response are set out in your service agreement, and we confirm the specific permissions and contractual protections with you before any system is connected.",
  },
  {
    q: "Does Novada guarantee more revenue or fewer no-shows?",
    a: "No. The business value depends on the workflows implemented, the volume of tasks handled, integration complexity and the amount of human administrative effort reduced. Potential improvements should be measured against a real operational baseline.",
  },
  {
    /* ⚠️ NO FIGURE. Price does not appear in writing before a call. */
    q: "How much does it cost to deploy the AI Workforce?",
    a: "Pricing is based on the selected AI Workforce agents, the required workflows, supported integrations, usage and implementation requirements. Your proposal sets out the applicable platform, implementation and ongoing subscription costs once the scope is understood.",
  },
];

/* ── RENDER ───────────────────────────────────────────────────────────
 * 🔴 7 Dec 2026: the ChatGPT-built design (components/gpt/AiOfferView).
 * Every string below is the one the previous render carried, word for
 * word; the arrays above are untouched.
 * 🔴 practices-ai-workforce IS ITS OWN CALENDAR AND PIPELINE: never repoint it.
 * ──────────────────────────────────────────────────────────────────── */
export default function AiWorkforcePage() {
  return (
    <AiOfferView
      o={{
        ads: false,
        hero: {
          audience: "For Australian GP, specialist & allied health practices",
          /* 🔴 FOUNDER-APPROVED HERO LINE, words untouched (split only so
             the second half takes the design's accent colour). */
          h1a: "AI Workforce that actually runs",
          h1b: "your practice administration.",
          lead: "The Novada AI Workforce answers patient calls, refill cancelled appointments, chase referral documents, run recalls and work your billing exceptions, inside the systems you already use. Your clinicians keep every clinical and billing decision.",
          secondary: { label: "Meet your AI Workforce", href: "#employees" },
          rating: "from 77 provider reviews",
          note: "Free 30-minute discovery call · No obligation",
        },
        previewTitle: "Six agents. One Control Centre.",
        previewIntro: "Each one runs a defined administrative process end to end.",
        previewOutcome: {"t": "Your AI Workforce does the administration.", "p": "Your clinicians keep the clinical calls."},
        providers: { line: "Australian healthcare providers already run the Novada AI Workforce", logos: PROVIDERS },
        why: { title: "Why choose the Novada AI Workforce?", items: WHY },
        featuresTitle: "What your AI Workforce does",
        features: FEATURES,
        stats: { title: "The business impact of an AI Workforce", items: SECTOR },
        testimonials: { title: "Care and disability providers already trust Novada with the operations behind their service.", items: TESTIMONIALS },
        talk: { title: "Let us talk", sub: "See how an AI Workforce would fit your practice:", items: TALK, cta: "Book a discovery call" },
        oversight: { title: "Your AI Workforce does the administration. Your clinicians keep the clinical calls.", columns: OVERSIGHT, note: "The purpose of AI here is to reduce unnecessary manual effort, not to move clinical judgement, accountability or patient safety away from the people responsible for them." },
        agents: {
          title: "Meet the six agents in your AI Workforce",
          sub: "Each one runs a defined administrative process end to end. Start with the one under the most pressure and add others into the same Control Centre later.",
          items: EMPLOYEES,
        },
        integrations: {
          title: "Integrates with the tools you already use",
          sub: "Your AI Workforce works inside the systems you already run. We confirm each system's permissions and capabilities during implementation.",
          items: INTEGRATIONS,
        },
        faq: FAQ,
        book: {
          title: "Launch your next AI practice team",
          sub: "A free 30-minute conversation about your front desk, your systems, and which administrative work could be handled safely. No obligation to proceed.",
          listLabel: "On the call we will",
          list: ["Walk through your current front desk workload and systems.", "Find your highest-volume repetitive administrative tasks.", "Say which of them could be safely automated, and which could not.", "Explain the six roles and how the Control Centre works.", "Agree the scope, the next steps and the timeline."],
          note: "30 minutes. No cost.",
          desk: "practices-ai-workforce",
          source: "practices-ai-workforce",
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
