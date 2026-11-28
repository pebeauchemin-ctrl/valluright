import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles, TrendingUp, FileCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { trackDemoClick, trackSignupStart } from "@/lib/marketing-analytics";
import { FooterEntityLine, FooterSeoLinks, RelatedLinksBlock } from "@/components/SeoLinks";
import { VALUATION_DISCLAIMER_SHORT } from "@/components/ValuationDisclaimer";
import { ORGANIZATION_REF } from "@/lib/site-entity";
import { pageMeta } from "@/lib/page-meta";

const PAGE_URL = "https://valuright.ai/what-is-my-accounting-practice-worth";
const TITLE = "What Is My Accounting Practice Worth? Free Planning Range | ValuRight";
const META =
  "How CPA, accounting, bookkeeping and tax practices are valued: recurring clients, " +
  "retention, fee mix, staff, owner dependence. Free range for owners 55+.";
// Ship date: re-bump all three (JSON-LD, visible line, sitemap lastmod) on merge day if merged later.
const SHIP_DATE_ISO = "2026-11-28";
const SHIP_DATE_LABEL = "November 28, 2026";
const LINK_CLS = "font-semibold text-accent hover:underline";
// Page disclaimer (brief rule 7): shown once in the body; adds "accounting advice".
const PAGE_DISCLAIMER =
  "Software-generated planning estimate only. Not a certified appraisal, legal advice, tax advice, accounting advice, investment advice, or guaranteed sale price. Rules on who may own an accounting or CPA firm and on sharing client files differ by state; check with your attorney or state board of accountancy.";
// [CONFIRM WITH CTO: industry list] resolved: Free Preview's industry picker (INDUSTRY_OPTIONS in
// src/lib/valuation.ts) has no accounting, CPA, bookkeeping, or tax-practice option, so the brief's
// fallback wording ships. ("Accounting / CPA" exists only as a subtype suggestion under
// Professional Services in onboarding/settings.)
const INDUSTRY_PICK_CARD =
  "Choose the closest professional-services category in Free Preview and note that you run an accounting or tax practice in your profile.";
const INDUSTRY_PICK_READY =
  "Choose the closest professional-services category and note that you run an accounting or tax practice in your profile.";

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${PAGE_URL}#webpage`,
  name: TITLE,
  headline: "What is my accounting practice worth?",
  description: META,
  url: PAGE_URL,
  inLanguage: "en-US",
  datePublished: SHIP_DATE_ISO,
  dateModified: SHIP_DATE_ISO,
  author: ORGANIZATION_REF,
  publisher: ORGANIZATION_REF,
  isPartOf: { "@id": "https://valuright.ai/#website" },
  about: ["Accounting practice valuation"],
  breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${PAGE_URL}#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://valuright.ai/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "What's my business worth?",
      item: "https://valuright.ai/what-is-my-business-worth",
    },
    { "@type": "ListItem", position: 3, name: "Accounting practice worth", item: PAGE_URL },
  ],
};

// Single source for the visible FAQ and the FAQPage JSON-LD (kept 1:1).
const FAQS: { q: string; a: string }[] = [
  {
    q: "How much is an accounting practice worth?",
    a:
      "It depends on recurring earnings and risk. Most owner-run practices start from Seller's " +
      "Discretionary Earnings times a risk-adjusted multiple. Client retention, fee mix, staff depth " +
      "and how much clients depend on you then move the range up or down.",
  },
  {
    q: "How do you value an accounting firm?",
    a:
      "Gather three years of financials and a client list with fees by service and client tenure. Add " +
      "back owner pay and personal or one-time costs to get SDE, then apply methods that fit. Adjust " +
      "for recurring work, retention risk, staff and how well the firm runs without you.",
  },
  {
    q: "Is there a rule of thumb for how much a CPA practice is worth?",
    a:
      "We don't publish multiples or rules of thumb. Prices depend on recurring fees, client tenure, " +
      "fee mix, staff, location, buyer type and deal terms such as retention-based payouts. Get current " +
      "figures from a broker or valuation professional who works with accounting practices.",
  },
  {
    q: "Why are accounting practice sales often paid out over time?",
    a:
      "Buyers are mostly paying for clients who keep coming back after you leave. Many deals tie part " +
      "of the price to how many clients stay over an agreed period after closing, so a clear transition " +
      "plan and strong client relationships with the firm protect your price.",
  },
  {
    q: "Does tax-season work count the same as monthly bookkeeping or advisory work?",
    a:
      "Not always. Buyers often see steady monthly or retainer work as more predictable than " +
      "once-a-year returns, though loyal returning tax clients still carry value. Show your fees by " +
      "service and billing type so a buyer can see what recurs.",
  },
  {
    q: "Is SDE or EBITDA used to value an accounting practice?",
    a:
      "Solo and owner-run practices usually start from SDE. Larger firms with partners or a manager " +
      "running daily work are often discussed on EBITDA, which assumes a paid manager replaces the " +
      "owner. ValuRight shows several methods side by side.",
  },
  {
    q: "What should be on a checklist before selling an accounting practice?",
    a:
      "Have three years of financials and returns, a client list with fees and tenure, engagement " +
      "letters, staff credentials and agreements, software and data details, insurance and claims " +
      "history, licenses, and a plan for introducing clients to the buyer. Check client-confidentiality " +
      "rules with an attorney first.",
  },
  {
    q: "Is this a certified appraisal of my accounting practice?",
    a:
      "No. Free Preview is a software-generated planning estimate to help you understand a range and " +
      "value drivers before you talk to a broker, appraiser or attorney. It is not a certified " +
      "appraisal, tax or legal advice, or a guaranteed sale price.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${PAGE_URL}#faq`,
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const DRIVERS: [string, string, string][] = [
  [
    "Recurring vs one-time clients",
    "Clients who return are what a buyer is mainly paying for; one-time projects may not come back",
    "Fees by client for three years, marked recurring or one-time",
  ],
  [
    "Client tenure",
    "Long-time clients have shown they stay, which lowers a buyer's risk",
    "Client list with the year each client started",
  ],
  [
    "Client concentration (largest clients)",
    "A few large clients can leave and take a noticeable share of fees with them",
    "Fees from your largest clients, three years, and who handles each",
  ],
  [
    "Fee mix by service",
    "Different services have different patterns and buyer interest. Direction only; we don't " +
      "publish a preferred mix",
    "Fees by service for three years",
  ],
  [
    "Billing type (monthly or retainer vs per return or hourly)",
    "Monthly and retainer billing tends to read as steadier than work billed one return or one " +
      "hour at a time",
    "Billing type per client",
  ],
  [
    "Fee levels vs your local market",
    "Fees far below the market can mean room to grow, or a buyer worry about how clients will " +
      "react to change",
    "Fee schedule, last increase and how clients responded",
  ],
  [
    "Owner and partner hours on client work",
    "The more client work that sits with you, the more earnings may walk out when you do",
    "A typical week: hours on client work, review, selling and managing",
  ],
  [
    "Who holds the client relationships",
    "If clients only know you, retention after closing is harder to defend",
    "Who services and talks to each major client today",
  ],
  [
    "Credentialed staff and reviewer depth",
    "Staff who can review and sign lower transition risk",
    "Roster with credentials, roles, hire dates and who reviews what",
  ],
  [
    "Staff retention and agreements",
    "Staff who stay, and signed agreements, lower the chance clients leave with them",
    "Tenure, signed confidentiality and non-solicit agreements (have an attorney review them)",
  ],
  [
    "Seasonality and capacity",
    "A practice stretched thin in the busy season has little room for a buyer to take on more",
    "Monthly fees and workload across a full year, plus any work you turned away",
  ],
  [
    "Software, data and portal",
    "A buyer needs records they can take over without starting from scratch",
    "Systems used, whether licenses and data transfer, and how files are organized",
  ],
  [
    "Engagement letters on file",
    "A signed letter shows what you promised each client and whom they hired",
    "Letters on file for each client and the firm name on them",
  ],
  [
    "Licensing and peer review status (attest firms)",
    "Lapsed or restricted status can limit who can step in",
    "Firm and individual license list, peer review history and any open issues (confirm rules " +
      "with your state board)",
  ],
  [
    "Professional liability claims history",
    "Open or repeated claims signal future cost and can slow a closing",
    "Claims history, current coverage and any open matters",
  ],
  [
    "Office lease or remote setup",
    "A buyer needs to know whether the space, or the remote setup, can transfer",
    "Lease term, renewal options and whether it can be assigned, or a note on how the team " +
      "works remotely",
  ],
];

export const Route = createFileRoute("/what-is-my-accounting-practice-worth")({
  head: () => ({
    meta: pageMeta({
      title: TITLE,
      description: META,
      url: PAGE_URL,
    }),
    links: [{ rel: "canonical", href: PAGE_URL }],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(webPageLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbLd) },
      { type: "application/ld+json", children: JSON.stringify(faqLd) },
    ],
  }),
  component: AccountingPracticeWorthLanding,
});

function Section({
  eyebrow,
  title,
  alt,
  children,
}: {
  eyebrow: string;
  title: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`border-t border-border/60${alt ? " bg-secondary/40" : ""}`}>
      <div className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-primary">{title}</h2>
        <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

const B = ({ children }: { children: React.ReactNode }) => (
  <strong className="text-foreground">{children}</strong>
);

function AccountingPracticeWorthLanding() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <BrandLogo size={40} withTagline />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#how-to-value" className="hover:text-foreground transition">
              How to value
            </a>
            <Link
              to="/pricing"
              search={{ checkout: undefined }}
              className="hover:text-foreground transition"
            >
              Pricing
            </Link>
            <Link to="/guides" className="hover:text-foreground transition">
              Guides
            </Link>
            <Link to="/demo" onClick={trackDemoClick} className="hover:text-foreground transition">
              See a sample
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/auth"
              className="text-sm font-medium text-foreground hover:text-accent transition hidden sm:inline"
            >
              Sign in
            </Link>
            <Link
              to="/auth"
              search={{ mode: "signup" }}
              onClick={trackSignupStart}
              className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition shadow-sm"
            >
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.95_0.025_158/0.5),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3 py-1 text-xs font-medium text-accent mb-6">
                <Sparkles className="h-3.5 w-3.5" />
                Free Preview · Accounting &amp; CPA practices
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-primary leading-[1.05]">
                What is my accounting practice worth?
              </h1>
              <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
                An accounting practice is usually worth a planning range built from recurring client
                earnings (SDE for owner-run practices, EBITDA for larger firms) times a
                risk-adjusted multiple, then moved by client retention, fee mix, partner dependence,
                credentialed staff and how much clients rely on you. This page is for owners of a
                CPA, accounting, bookkeeping or tax practice who are planning a sale or succession.
                It is not for people looking to hire a CPA to value some other business. Buyers pay
                mainly for client relationships and fees that stay after you leave. ValuRight Free
                Preview gives you a planning range in about 15 minutes. It is not a certified
                appraisal or a guaranteed sale price.
              </p>
              <p className="mt-3 text-xs font-medium text-muted-foreground">
                Last updated: {SHIP_DATE_LABEL}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/auth"
                  search={{ mode: "signup" }}
                  onClick={trackSignupStart}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition shadow-md hover:shadow-lg"
                >
                  Start your free valuation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/demo"
                  onClick={trackDemoClick}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-base font-semibold text-foreground hover:bg-secondary transition"
                >
                  See a sample
                </Link>
              </div>
              <p className="mt-5 text-xs text-muted-foreground">
                Planning estimate for accounting practice owners 55+. Not a certified appraisal, not
                legal, tax or accounting advice, and not a guaranteed sale price.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.28_0.07_250)] p-1 shadow-2xl">
                <div className="rounded-[14px] bg-card p-6">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Accounting practice Free Preview
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">
                      <TrendingUp className="h-3 w-3" /> Seven methods
                    </span>
                  </div>
                  <p className="mt-3 font-display text-xl font-semibold text-primary">
                    Planning range + Health Score for accounting practices
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    No "typical practice" dollar figures or multiples here. Your range comes from
                    your own numbers after you start Free Preview.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-foreground">
                    {[
                      INDUSTRY_PICK_CARD,
                      "SDE-first Main Street methods among seven approaches",
                      "Health Score out of 100 + prioritized recommendations",
                      "What-if scenarios on owner hours and client retention",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Software-generated planning estimate. Review with your CPA, broker or attorney
                before you set an asking price. Not legal, tax or accounting advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div id="how-to-value">
        <Section
          eyebrow="How to value an accounting practice"
          title="How to value an accounting practice: 5 steps"
          alt
        >
          <ol className="list-decimal space-y-3 pl-5">
            <li>
              <B>Pull three years of P&amp;Ls and tax returns, plus a client list with fees.</B>
              Buyers want to see where the money comes from, not one total. For each client, list
              the yearly fee, the main service (individual tax, business tax, bookkeeping or
              write-up, payroll, advisory or consulting, and audit or attest work if you do any),
              how you bill (monthly or retainer, per return, or hourly) and how many years they have
              been with you. If your practice software can run a fees-by-client report, start there.
            </li>
            <li>
              <B>Normalize to SDE.</B> Start with profit, then add back your own pay, family members
              on payroll, a personal car or phone the practice pays for, continuing education and
              dues that are really personal, and true one-time costs. Then do the step many owners
              skip: count a fair market cost for any work you do for free or at a discount, such as
              reviewing every return or managing staff. A buyer has to pay someone to do that work,
              so it belongs in the costs. Every add-back needs a receipt or a clear explanation.
            </li>
            <li>
              <B>Pick the right lens.</B> Solo and owner-run practices are usually priced on SDE
              times a multiple. Firms with partners, or a manager who already runs the daily work,
              are often discussed on EBITDA. We don't publish multiples or rules of thumb. Current
              figures should come from a broker or valuation professional who works with accounting
              practices. ValuRight's Free Preview builds an SDE-first planning range across seven
              methods, so you can see more than one view side by side.
            </li>
            <li>
              <B>Adjust for risk.</B> The drivers table below lists what buyers check and what to
              have documented. This is where two practices with similar earnings end up with
              different ranges.
            </li>
            <li>
              <B>Be clear about what is actually being sold.</B> That can mean client relationships
              and client files (with client consent where required), the firm name, phone number and
              website, staff, software licenses and data, and the office lease. Some deals are asset
              sales and some are sales of the whole entity. The tax and legal results are different,
              and this page cannot choose for you. Take that question to a CPA or tax adviser other
              than yourself, and to an attorney.
            </li>
          </ol>
          <p>
            See{" "}
            <Link to="/guides/how-to-value-a-small-business" className={LINK_CLS}>
              how small businesses are valued
            </Link>{" "}
            and{" "}
            <Link to="/methodology" className={LINK_CLS}>
              the seven methods
            </Link>{" "}
            ValuRight uses.
          </p>
        </Section>
      </div>
      <Section eyebrow="Recurring clients" title="Recurring clients are the core of the price">
        <p>
          When a buyer looks at an accounting practice, they are mostly looking at who comes back.
          Monthly bookkeeping and payroll clients, and tax clients who return year after year, are
          the heart of it. That income is easier to predict, and a buyer can plan around it.
        </p>
        <p>
          One-time work counts for less. A cleanup project, an entity setup, a response to a notice,
          a single consulting job: all of it is real income, but a buyer cannot count on it
          returning. The same goes for clients who only arrived this year. They have not yet shown
          they will stay. We don't publish a target share of recurring work. What matters is that
          you can show your own mix, honestly.
        </p>
        <p>
          The best single thing you can build is a <B>client list by tenure</B>. Use client numbers
          instead of names in your early conversations. Names and files come later, and only with
          client consent where it is required. Check that step with your attorney and state board
          first.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-foreground">
                <th className="py-2 pr-4 font-semibold">Client no.</th>
                <th className="py-2 pr-4 font-semibold">Main service</th>
                <th className="py-2 pr-4 font-semibold">Billing type</th>
                <th className="py-2 pr-4 font-semibold">Years with you</th>
                <th className="py-2 pr-4 font-semibold">Last full-year fee</th>
                <th className="py-2 font-semibold">Who deals with them</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/60 align-top">
                <td className="py-2 pr-4 font-medium text-foreground">(your data)</td>
                <td className="py-2 pr-4">
                  Individual tax / business tax / bookkeeping / payroll / advisory / attest
                </td>
                <td className="py-2 pr-4">Monthly or retainer / per return / hourly</td>
                <td className="py-2 pr-4">(your data)</td>
                <td className="py-2 pr-4">(your data)</td>
                <td className="py-2">You / a partner / a staff member</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Insurance agencies are valued in a similar way, because both depend on recurring client
          income and relationships. See
          <Link to="/what-is-my-insurance-agency-worth" className={LINK_CLS}>
            what is my insurance agency worth
          </Link>
          .
        </p>
      </Section>
      <Section eyebrow="Client retention" title="Will your clients stay after a sale?" alt>
        <p>
          This is the buyer's biggest worry, and it is a fair one. A practice is only worth what its
          clients keep paying for after you hand the keys over.
        </p>
        <p>A few things help clients stay:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <B>A planned introduction.</B> Clients hear about the change from you, in person or by
            phone for the larger ones, before they hear it any other way.
          </li>
          <li>
            <B>Time with you.</B> Many owners stay on for a season or two, so clients see the
            handover is calm and the work is in good hands.
          </li>
          <li>
            <B>Staff who already do the work.</B> If the people clients see every year are staying,
            the change feels smaller.
          </li>
          <li>
            <B>Engagement letters in the firm's name.</B> A client who signed with the firm is on
            firmer ground than one who only ever shook your hand.
          </li>
        </ul>
        <p>
          One caution. Sharing client and tax-return information with a buyer, even before a sale
          closes, has its own professional and federal rules. Check with your attorney and your
          state board of accountancy before you send any client file to anyone. Retention is the
          buyer's measure of success too, which is why many deals tie part of the price to it. More
          on that below.
        </p>
      </Section>
      <Section
        eyebrow="Owner dependence"
        title="Whose clients are they? Owner and partner dependence"
      >
        <p>
          If clients call you and not the firm, the value drops, because a buyer cannot buy your
          personal relationships. Common signs: you sign every return, you hold every key
          relationship, and nobody else knows the biggest clients' stories.
        </p>
        <p>
          If you have partners, a buyer will ask who brings clients in and who services them. Those
          are not always the same person. They will also want to read your partner agreement and any
          buy-sell terms, because those decide who can sell what, and when. Have your attorney
          review them early.
        </p>
        <p>
          The fix is the same either way: start moving client contact toward the firm, and toward
          staff or a successor, well before you go to market. Read
          <Link to="/guides/owner-dependence" className={LINK_CLS}>
            owner dependence: why buyers discount your business
          </Link>
          .
        </p>
      </Section>
      <Section eyebrow="Seasonality" title="Tax season and the seasonal cash cycle" alt>
        <p>
          Most practices that prepare returns are busy from winter into spring, with extension work
          trailing after that and a quieter summer. Money and workload both follow that cycle.
        </p>
        <p>
          That is why buyers look at full-year numbers, not a single strong quarter. A snapshot
          taken in the busy season can look better than the year really was, and one taken in summer
          can look worse. Show a full cycle, month by month, so the shape of your year is clear.
        </p>
        <p>
          Timing matters for the sale itself. Closing before a tax season or after one changes who
          earns that season's fees and how client retention gets measured. Have your broker or
          attorney spell out in the agreement how a season's fees and its returns are handled. We
          don't publish typical timing or terms.
        </p>
      </Section>
      <Section eyebrow="Your team" title="Staff and credentialed staff">
        <p>
          Buyers look hard at who does the work. Make a roster: CPAs, enrolled agents, other
          credentialed preparers, bookkeepers and admin. For each person, note their role, how long
          they have been with you, who reviews their work and who signs.
        </p>
        <p>
          Two questions come up every time. Will your staff stay after a sale? And what do they have
          signed? Confidentiality and non-solicit agreements can lower a buyer's worry about clients
          walking out the door, but only if they are in place and hold up. Have an attorney review
          them.
        </p>
        <p>
          State rules also differ on who may own a CPA firm compared with a bookkeeping or
          tax-preparation business. This page stays state-neutral. Check your state board of
          accountancy and your attorney before you settle on a buyer or a deal shape.
        </p>
      </Section>
      <Section eyebrow="Fee mix" title="Fee mix: tax, bookkeeping, advisory and attest" alt>
        <p>
          Buyers read your fee mix as a clue to how steady the income is. Steady monthly bookkeeping
          and payroll, and advisory relationships, often read differently to a buyer than a pile of
          once-a-year individual returns. Loyal returning tax clients still carry real value,
          especially when you can show how long they have stayed.
        </p>
        <p>
          Audit and attest work, if you do it, brings extra requirements around peer review and
          licensing. A buyer would need to meet those too, which narrows who can step in. If that is
          you, say so up front.
        </p>
        <p>
          We don't publish a preferred mix. What helps is clarity: your fees by service, your fees
          by billing type, and the same split for each of the last three years.
        </p>
      </Section>
      <Section eyebrow="Systems" title="Software, tech stack and clean data">
        <p>
          A buyer takes over your systems as well as your clients. Write down what you use for tax
          software, practice management, the client portal and document storage. Note whether each
          runs in the cloud or on your own computers, and whether the licenses and data can move to
          a new owner.
        </p>
        <p>
          A tidy, searchable file system makes a practice easier to take over. Paper files,
          scattered folders and one-person-only logins add work and risk for a buyer, and a buyer
          prices that in. Even a few months of cleanup before you go to market can help.
        </p>
      </Section>
      <Section eyebrow="Earnings base" title="SDE or EBITDA for an accounting practice?" alt>
        <p>
          <B>SDE</B> (Seller's Discretionary Earnings) is the total yearly benefit to one full-time
          owner: profit plus your pay and the personal or one-time costs the practice carries. It
          fits most solo and owner-run practices, where the buyer will step into your chair.
        </p>
        <p>
          <B>EBITDA</B> assumes a paid manager already runs the daily work, so that manager's salary
          stays in as a cost. Buyers tend to use it for larger firms with partners, senior staff and
          a manager in place.
        </p>
        <p>
          Which one a buyer uses changes the math, so know which conversation you're in. Read
          <Link to="/guides/sde-explained" className={LINK_CLS}>
            what SDE is
          </Link>
          . ValuRight shows several methods side by side so you can see both views.
        </p>
      </Section>
      <Section eyebrow="What moves the range" title="Accounting practice value drivers">
        <p className="text-sm">Qualitative only; not a benchmark table.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-foreground">
                <th className="py-2 pr-4 font-semibold">Driver</th>
                <th className="py-2 pr-4 font-semibold">Why buyers care</th>
                <th className="py-2 font-semibold">What to document</th>
              </tr>
            </thead>
            <tbody>
              {DRIVERS.map(([d, why, doc]) => (
                <tr key={d} className="border-b border-border/60 align-top">
                  <td className="py-2 pr-4 font-medium text-foreground">{d}</td>
                  <td className="py-2 pr-4">{why}</td>
                  <td className="py-2">{doc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          ValuRight's Health Score and recommendations flag several of these early, such as owner
          dependence, client concentration and recordkeeping, and what-if scenarios show how the
          planning range may move if you cut your own client hours or improve retention. That's
          model output from your inputs, not a promised sale price. More:
          <a href="/guides/exit-readiness#exit-readiness-checklist" className={LINK_CLS}>
            exit readiness checklist and your Health Score
          </a>
          .
        </p>
      </Section>
      <Section eyebrow="Add-backs" title="Accounting practice add-backs and traps" alt>
        <ul className="list-disc space-y-3 pl-5">
          <li>
            <B>Your pay.</B> Owner salary and benefits are a normal add-back when you are figuring
            SDE. Be ready to show what you actually took out.
          </li>
          <li>
            <B>Family on payroll.</B> Add back pay above what you'd pay someone else to do the same
            work. If your spouse runs the front desk or the books, a buyer has to replace that
            person.
          </li>
          <li>
            <B>Personal expenses.</B> A personal car, phone, travel, or dues and continuing
            education that are really personal can be a fair add-back if you can document them.
            Lifestyle spending dressed up as a business cost will get thrown out.
          </li>
          <li>
            <B>One-time projects counted as recurring.</B> A big cleanup or a one-off engagement is
            real income for the year it happened. Do not present it as income that will repeat.
          </li>
          <li>
            <B>Unbilled or written-off time.</B> If you routinely write off hours, or never bill for
            some work, a buyer will see either a pricing problem or fees that were never really
            earned. Know your numbers and be able to explain them.
          </li>
          <li>
            <B>Clients with no engagement letter.</B> If a client never signed anything, a buyer
            cannot be sure what the firm promised or whose client they are.
          </li>
          <li>
            <B>Below-market fees for friends and family.</B> Kind, and common. A buyer may not keep
            those prices, and may not keep those clients.
          </li>
          <li>
            <B>Unpaid owner review work.</B> If you review every return at no charge to the
            practice, that time has a real market cost. Leave it out and your earnings will look
            better than they are, and a buyer will notice.
          </li>
        </ul>
      </Section>
      <Section
        eyebrow="Selling"
        title="Who buys accounting practices, and how sales are often paid"
      >
        <p>
          Owners in this seat usually hear about a few paths: selling to a staff member or partner
          already in the practice, selling to another local firm, or selling to a larger or
          private-equity-backed firm. None of those is automatically better. The right path depends
          on what you want for your clients and staff, how long you're willing to stay, and how you
          want to get paid.
        </p>
        <p>
          Payment structures vary. Some of the price may be cash at closing. Some may be paid out
          over time and tied to which clients stay for an agreed period. Some may be a seller note
          paid over time. Many sellers also agree to stay on through a transition. We don't publish
          typical splits or prices. Compare offers on what you are likely to receive and what you
          have to stay to earn, not only on the headline number.
        </p>
        <p>
          Plan the timing, too. Cleaning up engagement letters, staff agreements and owner
          dependence often takes longer than the sale process itself. Read
          <Link to="/guides/how-to-sell-my-business" className={LINK_CLS}>
            how to sell my business
          </Link>{" "}
          and{" "}
          <Link to="/guides/exit-strategy-retirement" className={LINK_CLS}>
            building an exit strategy for retirement
          </Link>
          .
        </p>
      </Section>
      <Section eyebrow="Get ready" title="Selling an accounting practice checklist" alt>
        <p>
          Print this and tick it off. Gather it before you talk to a buyer, and share client-level
          detail only after you have checked confidentiality rules with your attorney.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Three years of P&amp;Ls and tax returns</li>
          <li>Client list with fees, main service and years with you</li>
          <li>Engagement letters for each client</li>
          <li>Billing records and an aging report of what clients owe</li>
          <li>Staff roster with credentials, pay and signed agreements</li>
          <li>Software licenses and a way to export your data</li>
          <li>Professional liability policy and claims history</li>
          <li>Licenses, firm registration, and peer review records if you do attest work</li>
          <li>Office lease (term, renewal options, whether it can be assigned)</li>
          <li>A plan for how and when clients will hear about the handover</li>
        </ul>
        <p>
          When you are ready for more, see the
          <a href="/guides/exit-readiness#exit-readiness-checklist" className={LINK_CLS}>
            exit readiness checklist
          </a>
          .
        </p>
      </Section>
      <Section eyebrow="Owner dependence" title="Your practice, or your relationships?">
        <p>
          If clients call your cell, you sign every return, and no one else could keep the biggest
          clients, a buyer is buying a job, not a practice. They respond with a lower price, a
          longer transition, or more of the price tied to retention later. Read
          <Link to="/guides/owner-dependence" className={LINK_CLS}>
            owner dependence: why buyers discount your business
          </Link>
          .
        </p>
        <h3 className="pt-4 font-display text-xl font-semibold text-primary">
          Accounting practice self-check (yes/no)
        </h3>
        <ol className="list-decimal space-y-3 pl-5">
          <li>Do clients call you personally instead of the firm or a staff member?</li>
          <li>Do you personally sign or review every return or deliverable?</li>
          <li>Are you the only person who really knows your biggest clients?</li>
          <li>Would two weeks away stop client work, billing or staff questions?</li>
          <li>
            Are engagement letters or staff agreements missing, unsigned or overdue for a legal
            review?
          </li>
        </ol>
        <p>
          More yeses mean transferability is your first project, before you settle on an asking
          price.
        </p>
      </Section>
      <Section
        eyebrow="Free Preview for accounting practice owners"
        title="What to have ready for Free Preview (about 15 minutes)"
        alt
      >
        <ul className="list-disc space-y-2 pl-5">
          <li>Recent P&amp;Ls and tax returns, plus a clear list of owner pay and add-backs</li>
          <li>
            A rough split of fees by service and by billing type (monthly or retainer, per return,
            hourly), even informal notes
          </li>
          <li>Your honest role: hours on client work, review, selling and managing staff</li>
          <li>
            Known issues you'd disclose anyway: a large client at risk, a missing engagement letter,
            a key staff member who may leave
          </li>
          <li>{INDUSTRY_PICK_READY}</li>
        </ul>
        <p>
          <B>Free Preview ($0, no credit card):</B> seven valuation methods, Health Score out of
          100, prioritized recommendations, what-if scenarios, manual entry and CSV import.
        </p>
        <p className="text-sm">
          Free Preview $0 · Essentials $99/mo · Exit Ready $249/mo. See
          <Link to="/pricing" search={{ checkout: undefined }} className={LINK_CLS}>
            Pricing
          </Link>
          . Paid buttons: <B>Start Essentials</B> / <B>Start Exit Ready</B>.
        </p>
        <p>
          Start with the{" "}
          <Link to="/what-is-my-business-worth" className={LINK_CLS}>
            general worth page
          </Link>{" "}
          if you run more than one kind of business.
        </p>
      </Section>

      <section className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-primary">
              Common questions
            </h2>
          </div>
          <div className="space-y-6" data-faq-list>
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-border bg-card p-5" data-faq-item>
                <h3 className="font-display text-lg font-semibold text-primary">{f.q}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            <Link to="/guides/sde-explained" className={LINK_CLS}>
              What is SDE?
            </Link>
            {" · "}
            <Link to="/methodology" className={LINK_CLS}>
              Methodology
            </Link>
            {" · "}
            <Link to="/guides/how-to-sell-my-business" className={LINK_CLS}>
              How to sell my business
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <FileCheck className="mx-auto h-8 w-8 text-accent" />
          <h2 className="mt-4 font-display text-3xl font-semibold text-primary">
            Ready to see your accounting practice's planning range?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Start your free valuation in minutes, no credit card required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/auth"
              search={{ mode: "signup" }}
              onClick={trackSignupStart}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-base font-semibold text-accent-foreground hover:bg-accent/90 transition shadow-md"
            >
              Start your free valuation <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/demo"
              onClick={trackDemoClick}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-6 py-3 text-base font-semibold text-foreground hover:bg-secondary transition"
            >
              See a sample
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link to="/what-is-my-business-worth" className={LINK_CLS}>
              What is my business worth?
            </Link>
            <Link to="/what-is-my-insurance-agency-worth" className={LINK_CLS}>
              What is my insurance agency worth?
            </Link>
            <Link to="/what-is-my-dental-practice-worth" className={LINK_CLS}>
              What is my dental practice worth?
            </Link>
            <Link to="/what-is-my-hvac-business-worth" className={LINK_CLS}>
              What is my HVAC business worth?
            </Link>
            <Link to="/what-is-my-plumbing-business-worth" className={LINK_CLS}>
              What is my plumbing business worth?
            </Link>
            <Link to="/what-is-my-rv-park-worth" className={LINK_CLS}>
              What is my RV park worth?
            </Link>
            <Link to="/what-is-my-mobile-home-park-worth" className={LINK_CLS}>
              What is my mobile home park worth?
            </Link>
            <Link to="/guides/exit-readiness" className={LINK_CLS}>
              Exit readiness
            </Link>
            <Link to="/guides/owner-dependence" className={LINK_CLS}>
              Owner dependence
            </Link>
            <Link to="/guides/sde-explained" className={LINK_CLS}>
              SDE explained
            </Link>
            <Link to="/methodology" className={LINK_CLS}>
              Methodology
            </Link>
            <Link to="/guides" className={LINK_CLS}>
              Guides
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">{PAGE_DISCLAIMER}</p>
        </div>
      </section>

      <RelatedLinksBlock current="/what-is-my-accounting-practice-worth" />

      <footer className="border-t border-border/60 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div>
              <BrandLogo size={36} variant="onDark" />
              <FooterEntityLine />
            </div>
            <div className="space-y-3 text-xs text-primary-foreground/60 max-w-md">
              {VALUATION_DISCLAIMER_SHORT}
              <div className="flex flex-wrap gap-4">
                <Link to="/privacy" className="hover:text-primary-foreground">
                  Privacy
                </Link>
                <Link to="/terms" className="hover:text-primary-foreground">
                  Terms
                </Link>
                <Link to="/methodology" className="hover:text-primary-foreground">
                  Methodology
                </Link>
                <Link to="/guides" className="hover:text-primary-foreground">
                  Guides
                </Link>
              </div>
              <FooterSeoLinks />
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-primary-foreground/10 text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} ValuRight.ai. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
