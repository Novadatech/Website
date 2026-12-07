import AiHomeView from "@/components/gpt/AiHomeView";
import { AUDIENCES, POSITION } from "@/content/offers";

/*
 * ══════════════════════════════════════════════════════════════════════
 * / — THE HOME PAGE.
 *
 * Rebuilt 10 November 2026 on the same shape as the two offer pages,
 * on the founder's instruction, as part of reducing the site to four
 * pages: this one, the two AI Workforce offers, and Why Novada.
 *
 * 🔴 IT IS NO LONGER A ROUTER BETWEEN TWO AUDIENCES. The page it
 * replaced sent a visitor to /care or /practices, each of which was a
 * hub listing two offers. Both hubs are archived and both pairs of
 * offers are retired. There are two offers now and this page names
 * them, so the hub layer has nothing left to do.
 *
 * ⚠️ THIS PAGE HAS NO CALENDAR AND SHOULD NOT GET ONE. Its job is to
 * put a visitor in front of the right offer page, where the booking
 * actually is. #book here is a chooser, not an embed. Putting a
 * calendar here would mean a booking that cannot be attributed to
 * either offer, which is how a lead reaches the wrong coordinator.
 *
 * ⚠️ THE POSITION LINE IS NOT ON THIS PAGE AND THAT IS NOT AN
 * OVERSIGHT. "We streamline the work behind the care." lives in the
 * footer, the page title and the share card, all of which this page
 * still carries. It was removed from the H1 in October when the
 * founder asked for an offer-led headline. Changing where it appears
 * is a brand decision and a three-file change: page.tsx,
 * opengraph-image.tsx and DeskFooter.
 * ══════════════════════════════════════════════════════════════════════
 */
/*
 * 🔴 7 DECEMBER 2026: REBUILT IN THE CHATGPT-BUILT DESIGN (founder: "Use this
 * new design"). Layout: components/gpt/AiHomeView.tsx. Every word is still
 * this file's. The product shots and HiBob hero are no longer rendered.
 */

/* The two offers. 🔴 THIS IS THE WHOLE OFFER SET as of 10 November
   2026. The Rostering Audit, Workforce Continuity, Revenue Leakage
   Audit and Patient Booking offers are retired and their pages
   archived. Do not add a third card here without the founder: the
   number of offers is a positioning decision, not a layout one. */
const OFFERS = [
  {
    eyebrow: "For NDIS, aged care & home care providers",
    name: "Novada AI Workforce for care",
    lead: "Rostering, compliance, HR and payroll, after-hours calls and claims administration.",
    points: [
      "Five specialised AI Workforce agents, deployed on their own or together.",
      "They fill the shift, chase the clearance and get the hours to payroll.",
      "Every action recorded in one Control Centre.",
    ],
    href: "/care/ai-workforce",
    cta: "See the care offer",
    img: "/ai-workforce/why-employees.png",
  },
  {
    eyebrow: "For GP, specialist & allied health practices",
    name: "Novada AI Workforce for practices",
    lead: "Patient calls, cancelled appointments, referrals, recalls and billing exceptions.",
    points: [
      "Six specialised AI Workforce agents, deployed on their own or together.",
      "They answer the call, refill the slot and work the claim.",
      "Your clinicians keep every clinical and billing decision.",
    ],
    href: "/practices/ai-workforce",
    cta: "See the practices offer",
    img: "/ai-workforce/why-systems.png",
  },
];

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
    b: "Your existing software keeps its records. The AI works across it rather than replacing it.",
  },
];

/* 🔴 SECTOR AND RESEARCH FIGURES, NOT NOVADA RESULTS, and phrased
   conditionally for that reason. The same rule as both offer pages:
   never replace one of these with a Novada performance number, and if
   a figure changes, the replacement needs a real published source
   recorded here first.

   ⚠️ `src` IS NOT RENDERED and is kept so provenance lives with the
   figure. Do not delete it as dead code.

   Sources: medRxiv systematic review (2025); McMaster Health Forum
   rapid review; Kaiser Permanente Medical Group; StewartBrown Aged
   Care Financial Performance Survey (Sep 2025); AIHW Aged Care
   Provider Workforce Survey (2023); BJGP systematic review. */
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
  {
    img: "/ai-workforce/stat-control-light.png",
    n: "15.2%",
    b: "Of general practice appointments are missed, on average",
    src: "BJGP systematic review",
  },
];

/* 🔴 VERBATIM AND FOUNDER-SUPPLIED. Do not reword, do not trim to fit
   the card. ⚠️ EMMANUELLA, TWO LS, founder-confirmed 29 October.
   ⚠️ NO HEADSHOTS: the repo holds no verified set, and a wrong face
   against a real client's quote is worse than no face. */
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

const FAQ = [
  {
    q: "What is the Novada AI Workforce?",
    a: "It runs on an AI-powered operational platform for Australian healthcare organisations. You engage specialised AI Workforce agents that coordinate and execute approved administrative workflows across your supported business systems.",
  },
  {
    q: "How is it different from ChatGPT or a conventional AI chatbot?",
    a: "A chatbot responds to questions or generates information. The Novada AI Workforce performs authorised operational actions through connected systems, follows defined workflows, requests approvals, verifies outcomes and maintains activity records.",
  },
  {
    q: "Can the AI Workforce actually complete tasks?",
    a: "That is the core purpose of the offering. A supported AI Workforce agent is designed to perform permitted actions rather than simply recommend them. Actual capabilities depend on the available integrations, configured workflows, system permissions and required approvals.",
  },
  {
    q: "Do we need to replace our current software?",
    a: "Not necessarily. The platform works alongside supported existing applications rather than requiring a wholesale system replacement, and your existing systems remain authoritative for their own records unless explicitly agreed otherwise.",
  },
  {
    q: "Does Novada guarantee cost savings?",
    a: "No. The business value depends on the workflows implemented, the volume of tasks handled, integration complexity and the amount of human administrative effort reduced. Potential efficiencies should be measured against a real operational baseline.",
  },
  {
    /* ⚠️ NO FIGURE. Price does not appear in writing before a call. */
    q: "How much does it cost to deploy the AI Workforce?",
    a: "Pricing is based on the selected AI Workforce agents, the required workflows, supported integrations, usage and implementation requirements. Your proposal sets out the applicable costs once the scope is understood.",
  },
];

/* ── THE PAGE ─────────────────────────────────────────────────────────
 * 🔴 7 Dec 2026: the ChatGPT-built design (components/gpt/AiHomeView).
 * Every string below is the one the previous render carried, word for
 * word; the arrays above are untouched. Still no calendar: #book is a
 * chooser.
 * ──────────────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <AiHomeView
      h={{
        hero: {
          audience: "For Australian care providers & medical practices",
          h1a: "AI Workforce that does the work.",
          h1b: "Not just tells you what needs doing.",
          lead: "The Novada AI Workforce runs the administration behind Australian healthcare, inside the systems you already use. They complete approved work, ask before anything consequential, and record every action in one place.",
          rating: "from 77 provider reviews",
        },
        offers: OFFERS,
        offersHead: {
          title: "Which one are you?",
          sub: "Two AI Workforces, built for the two kinds of organisation we serve. Pick the one that sounds like you.",
          previewTitle: "Pick the one that sounds like you.",
          previewIntro: "Two AI Workforces, built for the two kinds of organisation we serve.",
          outcome: OFFERS[0].points[2],
        },
        providersLine: "Australian healthcare providers already run the Novada AI Workforce",
        providers: PROVIDERS,
        why: { title: "Why choose the Novada AI Workforce?", items: WHY },
        how: {
          title: "Every action, visible in one place",
          bullets: [
            "Which tasks are done, running, waiting or stuck.",
            "Which actions are sitting on your approval.",
            "A traceable record of what each AI Workforce agent did, when, and in which system.",
          ],
          /* 🔴 LOAD-BEARING. Without it the Control Centre reads as a
             replacement system of record. */
          foot: "Your existing rostering, practice management, HR, payroll, billing and clinical systems remain the authoritative records for their respective functions unless explicitly agreed otherwise.",
          link: { label: "See the two offers", href: "#offers" },
        },
        stats: { title: "The business impact of an AI Workforce", items: SECTOR },
        testimonials: { title: "Running a healthcare organisation is complex. Novada takes the administration behind it off your team.", items: TESTIMONIALS },
        faq: FAQ,
        book: {
          title: "Launch your AI Workforce",
          sub: "Both start with a free 30-minute conversation about your workload, your systems and which work could be handled safely. No obligation to proceed.",
        },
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
