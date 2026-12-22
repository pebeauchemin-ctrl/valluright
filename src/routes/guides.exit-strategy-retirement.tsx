import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LegalSection, PublicPageShell } from "@/components/PublicPageShell";
import { trackDemoClick, trackSignupStart } from "@/lib/marketing-analytics";
import { VALUATION_DISCLAIMER_SHORT } from "@/components/ValuationDisclaimer";
import { ORGANIZATION_REF } from "@/lib/site-entity";
import { pageMeta } from "@/lib/page-meta";

// Ship date (Item 23). dateModified, visible Last updated and this URL's sitemap lastmod all use it.
const SHIP_DATE_ISO = "2026-12-22";
const SHIP_DATE_LABEL = "December 22, 2026";

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://valuright.ai/guides/exit-strategy-retirement#webpage",
  name: "Business Exit Strategy for Retirement (Owners 55+) | ValuRight",
  headline: "Business Exit Strategy for Retirement",
  description:
    "Planning to retire from your small business? A practical exit strategy: timeline, value drivers, and a free planning range before you list or talk to a broker.",
  url: "https://valuright.ai/guides/exit-strategy-retirement",
  inLanguage: "en-US",
  datePublished: "2026-09-15",
  dateModified: SHIP_DATE_ISO,
  author: ORGANIZATION_REF,
  publisher: ORGANIZATION_REF,
  mainEntityOfPage: "https://valuright.ai/guides/exit-strategy-retirement",
};

// Single source for the visible FAQ and the FAQPage JSON-LD (kept 1:1).
const FAQS: { q: string; a: string }[] = [
  {
    q: "When should I get a planning range if I want to retire in five years?",
    a: "Now — or at least early enough that you have years, not months, to fix transferability and earnings quality. The range is a baseline you update as you improve the business.",
  },
  {
    q: "Do I need a broker to have an exit strategy?",
    a: "No. An exit plan is not the same as hiring a broker. A broker is one go-to-market path after homework. Knowing your planning range, cleaning the financials, and reducing owner dependence matter regardless of who markets the company.",
  },
  {
    q: "Is ValuRight a certified appraisal for estate or legal use?",
    a: "No. It is a software-generated planning estimate for owners preparing an exit conversation. Use qualified professionals for formal appraisals, tax, or legal needs.",
  },
  {
    q: "What if my retirement number is higher than the planning range?",
    a: "That gap is useful information. You can work on value drivers, adjust timeline or lifestyle assumptions, or explore different transaction paths with advisors — with eyes open.",
  },
  {
    q: "How far before retirement should I start exit work?",
    a: "Prefer a 3–5 year runway if you still need to improve transferability and earnings quality. About 12 months can work if books are clean and owner dependence is already low. A short runway plus high dependence usually means tougher terms, longer transition, or both — not a fake national average, just how buyers price risk.",
  },
  {
    q: "What’s the difference between an exit strategy and succession?",
    a: "Succession answers who will run the business. A third-party sale still needs transferable operations and clean numbers even if a family member stays involved. Many owners need both tracks: who runs it, and how value is realized.",
  },
  {
    q: "Can I retire if the business still depends on me?",
    a: "You can try, but expect price pressure, earnouts, or a longer post-close stay. Reduce key-person risk before you list when you can. See Owner dependence and Exit readiness.",
  },
  {
    q: "What value drivers matter most before I list?",
    a: "Earnings quality, transferability (so the business runs without you on every decision), clean books, and repeatable revenue where it fits your model — the same drivers this guide already covers. No new “typical multiple” claims.",
  },
  {
    q: "What are the exit strategy options for a small business owner?",
    a: "Most owners exit in one of five ways: sell to an outside buyer; sell to an employee, family member or partner; keep ownership and let a manager run it; hand it over gradually; or close and sell the assets. Which one fits depends on the income you need, your timing, and how much the business still depends on you.",
  },
  {
    q: "What should a business exit strategy include?",
    a: "Your target exit date and income need, today's planning range, the gap between the two, the path you picked, the people who must be in place, your biggest risks, and a date to review it. One page is enough.",
  },
  {
    q: "How do business owners retire without selling?",
    a: "Some put a manager in place and keep ownership, living on the income the business pays them. Others hand over gradually while staying involved part-time. Either way the business has to run without you, and you still carry its risk, so talk it through with a CPA and a financial planner.",
  },
  {
    q: "What is an example of a business exit strategy?",
    a: "Example, not a real client: an owner in their early 60s gets a planning range, finds the business still runs through them (high owner dependence), trains a lead employee to take over quoting and customer calls, cleans up the books, and then decides between an outside sale and selling to that employee.",
  },
];

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://valuright.ai/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Guides",
      item: "https://valuright.ai/guides",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Exit strategy for retirement",
      item: "https://valuright.ai/guides/exit-strategy-retirement",
    },
  ],
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/guides/exit-strategy-retirement")({
  head: () => ({
    meta: pageMeta({
      title: "Business Exit Strategy for Retirement (Owners 55+) | ValuRight",
      description:
        "Planning to retire from your small business? A practical exit strategy: timeline, value drivers, and a free planning range before you list or talk to a broker.",
      url: "https://valuright.ai/guides/exit-strategy-retirement",
    }),
    links: [
      {
        rel: "canonical",
        href: "https://valuright.ai/guides/exit-strategy-retirement",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(webPageLd),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbLd),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqLd),
      },
    ],
  }),
  component: ExitStrategyGuide,
});

function ExitStrategyGuide() {
  return (
    <PublicPageShell
      heroCta
      seoFooter
      relatedLinksFor="/guides/exit-strategy-retirement"
      eyebrow="Owner’s guide"
      title="Business Exit Strategy for Retirement"
      description="If you are 55+ and the business still depends on you showing up, “retire someday” is not a plan — it is a hope. A practical exit strategy starts with a clear planning range, an honest look at what buyers will pay for, and enough runway to fix the risks that discount the price."
      answer="A business exit strategy for retirement is a plan to sell or hand off your company on your timeline: get a planning range, fix the risks buyers discount (especially owner dependence), and pick a path such as a third-party sale, family succession, or a management or employee buyout. For owners 55+, starting early is what gives you time to fix those risks."
      updated={SHIP_DATE_LABEL}
    >
      <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
        Peer-to-peer, no fake statistics: most owner-operators underestimate how long
        transferability takes. The goal of this page is a sober sequence you can act on — then
        review with your CPA, attorney, and (when ready) a broker or advisor.
      </p>

      <LegalSection title="Start with a planning range">
        <p>
          Before you list, promise a number to a spouse, or compare offers in your head, get a{" "}
          <strong>planning range</strong> grounded in earnings and risk — not a napkin multiple
          alone. ValuRight’s Free Preview gives a multi-method planning estimate and a Health Score
          that surfaces issues (including owner dependence) that often hold the number down.
        </p>
        <p>
          Use the range to answer: Is the business even in the zip code of the retirement number I
          need? If not, you either need time to improve transferability and earnings quality — or a
          different retirement math.
        </p>
        <p>
          Fine print stays the same: planning estimate, not a certified appraisal, not a guaranteed
          sale price. Start here:{" "}
          <Link
            to="/what-is-my-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            What is my business worth?
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Timeline: 3–5 years vs 12 months">
        <p>
          <strong>3–5 years (preferred for many owner-operators):</strong> Time to document the
          playbook, promote or hire ops leadership, introduce a second face on key accounts, clean
          financials, and test real time away from the business. Multiples and buyer confidence
          usually follow transferability.
        </p>
        <p>
          <strong>About 12 months:</strong> Possible if books are clean, dependence is already low,
          and you accept a narrower buyer pool or a longer post-sale transition. A last-minute
          scramble rarely fools diligence.
        </p>
        <p>
          <strong>Under 12 months with high owner dependence:</strong> Expect price pressure,
          earnouts, or a longer seller stay. See{" "}
          <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
            owner dependence
          </Link>
          .
        </p>
        <p>
          Pick the timeline that matches your life — then work backward to the value-driver list.
        </p>
      </LegalSection>

      <LegalSection title="What buyers pay for">
        <p>
          Buyers pay for <strong>transferable cash flow and lower risk</strong>, not for how hard
          you worked. Patterns that support a stronger planning range:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Earnings quality and honest add-backs (
            <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
              SDE explained
            </Link>
            )
          </li>
          <li>Recurring or repeatable revenue where it fits your model</li>
          <li>Clean, consistent financials</li>
          <li>Operations and customer relationships that survive without you</li>
          <li>A documented playbook someone else can follow</li>
        </ul>
        <p>
          Patterns that invite a discount: you are the rainmaker, pricing lives in your head, key
          accounts only call you, and a two-week offline vacation would break the place.
        </p>
      </LegalSection>

      <LegalSection title="Owner dependence and succession">
        <p>
          Succession is not only “who gets the keys.” For a third-party sale, succession means the
          business can operate while you step back. For a family or key-employee path, it means a
          trained successor and a written transition — still with clean numbers.
        </p>
        <p>
          ValuRight’s Health Score is built to flag owner-risk style issues early so you can
          prioritize what to fix before you go to market.
        </p>
        <p>
          You can also work through a printable{" "}
          <Link to="/guides/exit-readiness" className="font-semibold text-accent hover:underline">
            exit readiness checklist
          </Link>{" "}
          to see where a buyer would push back.
        </p>
      </LegalSection>

      <LegalSection title="Advisors you’ll need">
        <p>You do not need everyone on day one. As you get serious:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>CPA</strong> — quality of earnings, tax structure of a sale, add-back hygiene
          </li>
          <li>
            <strong>Business attorney</strong> — LOI, purchase agreement, reps and warranties
          </li>
          <li>
            <strong>Broker or M&amp;A advisor</strong> (optional path) — go-to-market, when you
            choose that route
          </li>
          <li>
            <strong>Financial planner</strong> — how sale proceeds fund retirement
          </li>
        </ul>
        <p>
          ValuRight does not replace those people. It helps you walk in with a planning range and a
          clearer punch list.
        </p>
        <p className="text-xs">{VALUATION_DISCLAIMER_SHORT}</p>
      </LegalSection>

      <LegalSection title="Exit strategy options for small business owners">
        <p>
          Most owners of a small business leave it one of five ways: sell to an outside buyer, sell
          to an employee, a family member or a partner, step back and keep ownership while a manager
          runs the company, hand it over gradually while you stay on part-time or carry a note, or
          close it and sell the assets.
        </p>
        <p>
          <strong>Sell to an outside buyer.</strong> This fits an owner who wants a clean break and
          has a business that can run without them. A stranger will test the books, customers and
          team before paying. For the steps of a sale, see{" "}
          <Link
            to="/guides/how-to-sell-my-business"
            className="font-semibold text-accent hover:underline"
          >
            How to sell my small business
          </Link>
          .
        </p>
        <p>
          <strong>Sell to an employee, family member or partner.</strong> This fits an owner who
          cares most about continuity: the same people, the same name, the same customers. The buyer
          may need time to learn the job and may lack the cash to pay you all at once. How these
          deals are usually financed is covered in the how-to-sell guide linked above, so it is not
          repeated here.
        </p>
        <p>
          <strong>Step back and keep ownership.</strong> This fits an owner who wants the business
          to keep paying them rather than turn it into cash. You need a manager you trust, and you
          still carry the risk if trade slows or the manager leaves.
        </p>
        <p>
          <strong>A gradual handover, staying on part-time or carrying a note.</strong> This fits an
          owner who is not ready to stop completely, or a buyer who needs you nearby while customers
          adjust. Agree in writing what you will still do and how you get paid.
        </p>
        <p>
          <strong>Close and sell the assets.</strong> This fits a business that depends almost
          entirely on the owner, or one where the equipment and stock are worth more to buyers than
          the business as a going concern. Plan the wind-down with your CPA and attorney.
        </p>
      </LegalSection>

      <LegalSection title="What a business exit strategy should include (one-page template)">
        <p>
          A useful exit strategy fits on one page. Copy this list and fill in each line in your own
          words.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Your target exit date and income need.</strong> When you would like to step
            away, and what you will need the business, or the money from it, to provide afterward.
          </li>
          <li>
            <strong>Your planning range today.</strong> What the business looks like it could be
            worth now, as a range.{" "}
            <Link
              to="/guides/how-to-value-a-small-business"
              className="font-semibold text-accent hover:underline"
            >
              How to value a small business
            </Link>{" "}
            explains how that range is built.
          </li>
          <li>
            <strong>The gap between them.</strong> Whether the range gets close to your income need,
            falls short, or leaves room to spare.
          </li>
          <li>
            <strong>The path you picked.</strong> One of the five options above, or the two you are
            still weighing.
          </li>
          <li>
            <strong>Who must be in place.</strong> The successor or manager, plus your CPA, attorney
            and financial planner.
          </li>
          <li>
            <strong>Your three biggest risks.</strong> For many owners these are owner dependence,
            customers concentrated in a few accounts, and books that are hard to follow.
          </li>
          <li>
            <strong>When you will review it.</strong> A date to sit down with the page again and
            update it.
          </li>
        </ul>
        <p>
          To see how ready the business is today, work through the printable{" "}
          <a
            href="/guides/exit-readiness#exit-readiness-checklist"
            className="font-semibold text-accent hover:underline"
          >
            exit readiness checklist
          </a>{" "}
          and add anything it flags to your risks.
        </p>
      </LegalSection>

      <LegalSection title="A business exit strategy example">
        <p>
          <strong>Example, not a real client.</strong> The owner and business below are made up, to
          show the template filled in.
        </p>
        <p>
          An owner in their early 60s runs a heating and cooling company and wants to step away.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Planning range today.</strong> They get a planning range for the company.{" "}
            <Link
              to="/what-is-my-business-worth"
              className="font-semibold text-accent hover:underline"
            >
              What is my business worth?
            </Link>{" "}
            is the starting point, and{" "}
            <Link
              to="/what-is-my-hvac-business-worth"
              className="font-semibold text-accent hover:underline"
            >
              What is my HVAC business worth?
            </Link>{" "}
            covers what buyers of a heating and cooling company tend to look at.
          </li>
          <li>
            <strong>The gap.</strong> They write down what they want retirement to cover and compare
            it with the range, then check the gap with a financial planner.
          </li>
          <li>
            <strong>What they find.</strong> The business still runs through them. They quote the
            big jobs, and no one else can price work.
          </li>
          <li>
            <strong>Successor.</strong> They pick a lead tech who knows the crews and start handing
            over quoting, scheduling and customer calls.
          </li>
          <li>
            <strong>Books.</strong> They ask their CPA to separate personal spending from business
            costs and make the statements consistent.
          </li>
          <li>
            <strong>Path.</strong> With the lead tech running more of the company, two choices stay
            open: an outside sale, or selling to the lead tech.
          </li>
          <li>
            <strong>Review.</strong> They set a date to look at the page again with their CPA.
          </li>
        </ul>
        <p>
          The point is to see the gap early and give the business time to depend less on the owner.
        </p>
      </LegalSection>

      <LegalSection title="How business owners retire: turning the business into retirement income">
        <p>How the business pays for your retirement depends on the path you choose.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>A sale</strong> pays you a lump sum at closing, or a series of payments if you
            carry a note for the buyer. Afterward, that money has to last, which is a job for a
            financial planner.
          </li>
          <li>
            <strong>Keeping ownership with a manager</strong> pays you ongoing income from profits.
            You keep the upside, and you keep the risk if the business has a bad stretch or the
            manager moves on.
          </li>
          <li>
            <strong>A gradual handover</strong> can mix the two: some money up front, some paid over
            time, and perhaps a part-time role for a while.
          </li>
        </ul>
        <p>
          Compare the retirement number and the planning range early, while there is still time to
          act. If the range falls short of what you need, owners usually have three levers:
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            <strong>Raise the value first.</strong> Work on earnings, clean books and owner
            dependence.
          </li>
          <li>
            <strong>Change the path.</strong> A path that pays over time, or keeping ownership for
            income, may fit better than a single sale.
          </li>
          <li>
            <strong>Change the date.</strong> Stepping away later gives the first two levers more
            room to work.
          </li>
        </ol>
        <p>
          This is not financial advice. Bring a financial planner and your CPA into the comparison.
        </p>
      </LegalSection>

      <LegalSection title="Succession planning for small and family businesses">
        <p>
          Succession planning is the people side of an exit: who takes over, and how they get ready.
          The FAQ below explains how succession differs from an exit strategy, so one sentence is
          enough here.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Choose who will run it.</strong> Pick the person who can carry the business, and
            tell them what you have in mind.
          </li>
          <li>
            <strong>Train them on the parts only you do.</strong> Pricing, quoting, hiring and key
            account relationships are usually where the gaps are.
          </li>
          <li>
            <strong>Write down the playbook.</strong> Put how the work gets done and how decisions
            are made where the successor can find them.
          </li>
          <li>
            <strong>Introduce them to key customers and suppliers.</strong> Let them meet the
            successor while you can still make the introduction.
          </li>
          <li>
            <strong>Agree your role during the handover.</strong> Decide what you will still handle,
            who customers should call, and when you step back.
          </li>
        </ul>
        <p>
          In a family business there is often a second question: how to be fair between the children
          who work in the business and those who do not. That belongs with your attorney and estate
          planner.
        </p>
        <p>
          A successor only helps if the business can run without you.{" "}
          <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
            Owner dependence
          </Link>{" "}
          explains how to spot and reduce that risk.
        </p>
      </LegalSection>

      <LegalSection title="Exit planning for owners 55+: first moves this year">
        <p>
          If you are fifty-five or older and have not started, these first moves do not commit you
          to any path. They are actions in order, not a schedule.
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            <strong>Get a planning range.</strong> Know roughly what the business could be worth
            today. To understand the earnings figure behind it, read{" "}
            <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
              What is SDE?
            </Link>
            .
          </li>
          <li>
            <strong>Write the one-page plan.</strong> Fill in the template above, even if some lines
            are guesses for now.
          </li>
          <li>
            <strong>Find the biggest owner-dependence gap.</strong> Name the one thing that would
            stop if you were away.
          </li>
          <li>
            <strong>Book a CPA review of three years of books.</strong> Ask what a buyer or lender
            would question.
          </li>
          <li>
            <strong>Talk to a financial planner about your number.</strong> Find out what you need
            the business to provide.
          </li>
          <li>
            <strong>Pick a review date.</strong> Put it on the calendar and come back to the page.
          </li>
        </ol>
        <p>Each step makes the next easier.</p>
      </LegalSection>

      <LegalSection title="FAQ">
        {FAQS.map((f) => (
          <div key={f.q}>
            <p className="font-semibold text-foreground">{f.q}</p>
            <p className="mt-1">{f.a}</p>
          </div>
        ))}
      </LegalSection>

      <div className="mt-10 space-y-4 rounded-xl border border-border bg-card p-6">
        <p className="font-display text-xl font-semibold text-primary">Next steps</p>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/auth"
            search={{ mode: "signup" }}
            onClick={trackSignupStart}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition shadow-sm"
          >
            Start your free valuation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/demo"
            onClick={trackDemoClick}
            className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition"
          >
            See a sample
          </Link>
        </div>
        <div className="flex flex-wrap gap-4 pt-2 text-sm">
          <Link
            to="/guides/how-to-sell-my-business"
            className="font-semibold text-accent hover:underline"
          >
            How to sell my business
          </Link>
          <Link
            to="/guides/how-to-value-a-small-business"
            className="font-semibold text-accent hover:underline"
          >
            How to value a small business
          </Link>
          <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
            Owner dependence
          </Link>
          <Link to="/methodology" className="font-semibold text-accent hover:underline">
            Methodology
          </Link>
        </div>
      </div>
    </PublicPageShell>
  );
}
