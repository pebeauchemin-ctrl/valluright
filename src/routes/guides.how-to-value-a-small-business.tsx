import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LegalSection, PublicPageShell } from "@/components/PublicPageShell";
import { trackDemoClick, trackSignupStart } from "@/lib/marketing-analytics";
import { VALUATION_DISCLAIMER_SHORT } from "@/components/ValuationDisclaimer";
import { ORGANIZATION_REF } from "@/lib/site-entity";
import { pageMeta } from "@/lib/page-meta";

// Ship date (Item 21). dateModified, visible Last updated and this URL's sitemap lastmod all use it.
const SHIP_DATE_ISO = "2026-12-22";
const SHIP_DATE_LABEL = "December 22, 2026";

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://valuright.ai/guides/how-to-value-a-small-business#webpage",
  name: "How to Value a Small Business (Owner’s Guide) | ValuRight",
  headline: "How to Value a Small Business (Owner’s Guide)",
  description:
    "Learn how Main Street buyers price a small business — SDE, multiples, and what moves the range. Then run a free ValuRight planning estimate.",
  url: "https://valuright.ai/guides/how-to-value-a-small-business",
  inLanguage: "en-US",
  datePublished: "2026-09-09",
  dateModified: SHIP_DATE_ISO,
  author: ORGANIZATION_REF,
  publisher: ORGANIZATION_REF,
  mainEntityOfPage: "https://valuright.ai/guides/how-to-value-a-small-business",
};

// Single source for the visible FAQ and the FAQPage JSON-LD (kept 1:1).
const FAQS: { q: string; a: string }[] = [
  {
    q: "Is there one number for what my business is worth?",
    a: "Usually no. Buyers think in a planning range built from earnings and risk (transferability, concentration, documentation), not a single multiple on a napkin. Use the range for homework before you set an asking price with advisors. It is not a certified appraisal.",
  },
  {
    q: "Should I use SDE or EBITDA?",
    a: "If you still run day-to-day sales and ops, buyers usually start with Seller’s Discretionary Earnings (SDE) — the total annual benefit to one full-time owner-operator. More professionally managed companies often discuss EBITDA. The wrong earnings base misprices every later conversation.",
  },
  {
    q: "What does the “2×–4× SDE” band on this page mean?",
    a: "It is rough Main Street planning shorthand already stated on this page — not a promise, not an industry comps table, and not your sale price. Industry, size, growth, and transferability move where a buyer lands inside (or outside) that band.",
  },
  {
    q: "Why check more than one valuation method?",
    a: "A single rule of thumb is fragile. ValuRight blends several methods appropriate to the business into a headline planning range with confidence notes.",
  },
  {
    q: "What should I do with a planning range?",
    a: "Compare it to your retirement or walk-away number, pick which risks to fix first (especially owner dependence), then talk to a CPA or broker before you publish an asking price. The range is homework — not a listing price by itself.",
  },
  {
    q: "Does Free Preview replace an appraisal?",
    a: "No. Free Preview is a software-generated planning estimate for owners getting oriented. Use a formal appraisal when lenders, courts, tax, or a purchase agreement require one.",
  },
  {
    q: "How do you value a small business to sell?",
    a: "Start with an honest earnings base: SDE for an owner-run business, or EBITDA when a manager runs it. Apply a market range for businesses like yours, adjust it for risks such as owner dependence, customer concentration and thin records, then cross-check with a second method. The result is a planning range to test with a CPA or broker, not a price.",
  },
  {
    q: "Can you value a business based on revenue?",
    a: "Only as a rough cross-check. Buyers pay for profit and risk, and two businesses with the same sales can earn very different amounts. Start from SDE or EBITDA, and use revenue to sanity-check the result.",
  },
  {
    q: "How do you value a business based on profit?",
    a: "Recast the profit into SDE or EBITDA by adding back the owner’s pay, perks and one-time costs that a buyer would not repeat. Then apply a market range for businesses like yours and adjust it for risk. Net profit from the tax return alone usually understates what a buyer would receive.",
  },
  {
    q: "How do you value a business with no assets?",
    a: "On its earnings and on how well they transfer to a new owner. For a service business, goodwill is most of the value, so owner dependence, customer concentration and clean records matter most. A buyer is paying for cash flow that continues, not for equipment.",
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
      name: "How to value a small business",
      item: "https://valuright.ai/guides/how-to-value-a-small-business",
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

export const Route = createFileRoute("/guides/how-to-value-a-small-business")({
  head: () => ({
    meta: pageMeta({
      title: "How to Value a Small Business (Owner’s Guide) | ValuRight",
      description:
        "Learn how Main Street buyers price a small business — SDE, multiples, and what moves the range. Then run a free ValuRight planning estimate.",
      url: "https://valuright.ai/guides/how-to-value-a-small-business",
    }),
    links: [
      {
        rel: "canonical",
        href: "https://valuright.ai/guides/how-to-value-a-small-business",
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
  component: HowToValueGuide,
});

function HowToValueGuide() {
  return (
    <PublicPageShell
      heroCta
      seoFooter
      relatedLinksFor="/guides/how-to-value-a-small-business"
      eyebrow="Owner’s guide"
      title="How to Value a Small Business (Owner’s Guide)"
      description="Owners usually want one number: “What’s it worth?” Buyers almost never work that way. They think in a range, stress-test the earnings, and discount for risk. A planning estimate is homework — not a certified appraisal and not a guaranteed sale price."
      answer="To value a small business, start with its owner earnings (usually seller's discretionary earnings, or SDE), apply a range of market multiples and cross-check with other methods, then adjust for risks such as owner dependence. The result is a planning range, not a single number and not a certified appraisal."
      updated={SHIP_DATE_LABEL}
    >
      <LegalSection title="Pick the earnings base">
        <p>
          If you still run day-to-day sales and ops, buyers usually care about Seller’s
          Discretionary Earnings (SDE): the total annual benefit to one full-time owner-operator. If
          a management team can run the company without you, EBITDA becomes more relevant. Using the
          wrong base misprices the business.
        </p>
      </LegalSection>

      <LegalSection title="How SDE is typically built">
        <p>
          Start from profit, then add back one owner’s compensation and perks, interest, taxes,
          depreciation/amortization, and documented one-time or personal expenses that a new owner
          would not keep. Keep add-backs honest — buyers and lenders will ask for proof.
        </p>
      </LegalSection>

      <LegalSection title="Apply a market multiple">
        <p>
          Main Street owner-operated businesses often trade in a rough band around 2×–4× SDE, with
          industry, size, growth, and risk moving the multiple. Recurring revenue, clean books, and
          transferable operations support the higher end. Owner dependence, customer concentration,
          and thin documentation pull it down.
        </p>
      </LegalSection>

      <div className="my-8 rounded-xl border border-accent/20 bg-accent-soft/40 p-6 text-center">
        <p className="font-display text-lg font-semibold text-primary">
          Ready for a planning range built from multiple methods?
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Free Preview takes about 15 minutes — no credit card.
        </p>
        <Link
          to="/auth"
          search={{ mode: "signup" }}
          onClick={trackSignupStart}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition shadow-sm"
        >
          Start your free valuation <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <LegalSection title="Cross-check more than one method">
        <p>
          A single rule of thumb is fragile. ValuRight blends several methods — including SDE and
          EBITDA multiples, revenue sanity checks, simplified DCF, asset-based floor,
          comparable-sales context, and cap rate / NOI when the business is income-property oriented
          (for example RV parks and campgrounds) — into a planning range with confidence notes. Own
          a park? Here's{" "}
          <Link
            to="/what-is-my-rv-park-worth"
            className="font-semibold text-accent hover:underline"
          >
            how to value an RV park or campground
          </Link>
          , step by step. For trade-specific examples, see{" "}
          <Link
            to="/what-is-my-plumbing-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            how a plumbing business is valued
          </Link>{" "}
          or{" "}
          <Link
            to="/what-is-my-landscaping-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            how a landscaping business is valued
          </Link>
          . Own an insurance agency? See{" "}
          <Link
            to="/what-is-my-insurance-agency-worth"
            className="font-semibold text-accent hover:underline"
          >
            how an insurance agency is valued
          </Link>
          . Own a mobile home park? See{" "}
          <Link
            to="/what-is-my-mobile-home-park-worth"
            className="font-semibold text-accent hover:underline"
          >
            how a mobile home park is valued
          </Link>
          . For a step-by-step{" "}
          <Link to="/what-is-my-mobile-home-park-worth" className="font-semibold text-accent hover:underline">
            mobile home park valuation
          </Link>
          , see the park page. Own an accounting, CPA, bookkeeping or tax practice? See{" "}
          <Link
            to="/what-is-my-accounting-practice-worth"
            className="font-semibold text-accent hover:underline"
          >
            how an accounting practice is valued
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="How to value a small business to sell (seller's view vs buyer's view)">
        <p>
          A seller and a buyer look at the same business from opposite ends. A fair range sits where
          their two views overlap.
        </p>
        <p>
          <strong>The seller's view starts with the past.</strong> What did this business earn for
          you? That is your pay, your perks and the profit left over, cleaned up with honest
          add-backs.
        </p>
        <p>
          <strong>The buyer's view starts with the future.</strong> What will this business earn for
          me, without you in the chair? A buyer takes the same earnings and asks what is left after
          paying a manager, if the owner's job has to be filled, and after the payments on any loan
          used to buy the business. That leftover cash is what pays for the price.
        </p>
        <p>
          So two sensible people can read the same books and land in different places. You see years
          of work. A buyer sees a job to fill and a loan to repay. The planning range is the stretch
          where both views can be defended.
        </p>
        <p>Here is how to value a small business to sell, in order:</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            Pick the earnings base: SDE for an owner-run business, EBITDA when a manager runs it.
          </li>
          <li>Apply a market range for businesses like yours.</li>
          <li>
            Adjust for risk: owner dependence, customer concentration, thin records and how steady
            the earnings are.
          </li>
          <li>Cross-check with a second method.</li>
          <li>
            Treat the result as a planning range and test it with a CPA or broker before you name an
            asking price.
          </li>
        </ol>
        <p>
          For a first range, see{" "}
          <Link
            to="/what-is-my-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            What is my business worth?
          </Link>
          . When you are ready to go to market, read{" "}
          <Link
            to="/guides/how-to-sell-my-business"
            className="font-semibold text-accent hover:underline"
          >
            How to sell my small business
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Valuing a business based on revenue vs based on profit">
        <p>
          Buyers of Main Street businesses pay for profit, meaning SDE or EBITDA, not for sales. A
          revenue rule of thumb is a rough cross-check at best.
        </p>
        <p>
          Sales tell you how much money came in. Profit tells you how much was left for an owner.
          Two businesses can have the same sales and very different profits: one carries heavy
          costs, thin pricing or a lot of rework, and the other runs lean. A buyer pays more for the
          lean one, because it pays them back.
        </p>
        <p>
          So a shortcut built on yearly sales can tell you whether a number sounds wildly off. It
          cannot tell you what the number should be.
        </p>
        <p>
          <strong>When a revenue view does show up.</strong> Very steady, recurring-revenue
          businesses, where sales come back every month and costs are predictable, are sometimes
          looked at partly through revenue. And anyone can use revenue as a sanity check once the
          real work is done. If your earnings-based range and a revenue shortcut disagree sharply,
          look at your costs and add-backs again. Do not just pick the higher number.
        </p>
        <p>
          <strong>The better habit is to value on profit.</strong> Recast your profit into SDE or
          EBITDA, apply a market range, then adjust for risk. This page does not publish revenue
          multiples, and ValuRight's Free Preview uses revenue as one check among several methods,
          not as the lead.
        </p>
      </LegalSection>

      <LegalSection title="SDE, EBITDA or net profit: which number to use">
        <p>
          If you run the business, use SDE. If a manager runs it, or it is larger, use EBITDA. Net
          profit from the tax return is usually the wrong starting number on its own.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>SDE (Seller's Discretionary Earnings)</strong> fits owner-run businesses. It
            shows what one full-time owner-operator gets from the business, pay and profit together.
          </li>
          <li>
            <strong>EBITDA</strong> fits businesses that run on hired management, and larger ones.
            It is earnings before interest, taxes, depreciation and amortization, with a fair
            manager's pay already counted as a cost.
          </li>
          <li>
            <strong>Net profit on the tax return</strong> is what is left after the owner's pay,
            perks, interest, depreciation and any one-time costs. Some owners run personal costs
            through the business, or keep their own pay low. So net profit usually understates what
            a buyer would actually receive. A buyer who sees only that number sees a smaller
            business than the one you run. Honest, documented add-backs close the gap.
          </li>
        </ul>
        <p>
          Pick the base before you pick the multiple. A multiple built for SDE, applied to EBITDA,
          gives an answer that looks precise and is not.
        </p>
        <p>
          This page does not repeat the full SDE build. The short version is in "How SDE is
          typically built" above, and the step-by-step walkthrough, with the kinds of add-backs
          buyers accept, is in{" "}
          <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
            What is SDE?
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="The three valuation methods in plain English">
        <p>
          People who value businesses use three families of methods. Here they are without the
          jargon.
        </p>
        <p>
          <strong>Market method: multiples of earnings.</strong> It asks what businesses like yours
          tend to sell for, and states that as a multiple of earnings. It is quick, and it is how
          buyers and brokers talk. It is only as good as the earnings number behind it.
        </p>
        <p>
          <strong>Income method: what future cash flow is worth today.</strong> Money next year is
          worth less than money now, and risky cash is worth less than safe cash. So this method
          adds up the cash a business is expected to produce and discounts it for time and risk. For
          property-heavy businesses, a common version is a cap rate, which turns a property's yearly
          net income into a value using the rate of return a buyer expects. For an example, see{" "}
          <Link
            to="/what-is-my-mobile-home-park-worth"
            className="font-semibold text-accent hover:underline"
          >
            how a mobile home park is valued
          </Link>
          .
        </p>
        <p>
          <strong>Asset method: what the stuff is worth.</strong> It adds up the equipment,
          inventory and property, then subtracts debts. It is more of a floor than a price, and it
          matters most when a business earns little beyond what it owns.
        </p>
        <p>
          <strong>Which one usually leads?</strong> For most Main Street businesses, the market
          method on SDE or EBITDA leads, because buyers shop on earnings. The income and asset
          methods are cross-checks. If the income view lands far from the market view, ask why
          before you trust either one.
        </p>
        <p>
          ValuRight runs seven methods, shows them side by side and blends them into a planning
          range with confidence notes. How each one works, and how they are combined, is on the{" "}
          <Link to="/methodology" className="font-semibold text-accent hover:underline">
            methodology
          </Link>{" "}
          page.
        </p>
      </LegalSection>

      <LegalSection title="Valuing a business with few assets or uneven profit">
        <p>
          <strong>Few assets.</strong> A consultant, bookkeeper, agency or cleaning crew has little
          equipment to sell. These businesses are valued on their earnings and on whether those
          earnings can pass to a new owner. Most of the value is goodwill, meaning the customers,
          the reputation and the way the work gets done. The question is "would the customers and
          the cash flow stay after I leave?"
        </p>
        <p>
          <strong>Uneven profit.</strong> A down year, one big job that will not repeat, a year you
          hired ahead of the work. Buyers do not take your best year or your worst. They look at a
          multi-year average and the trend, whether it is rising, flat or falling, and they ask why.
          Have the story ready: what happened, whether it is fixed, and the records that show it. A
          dip with a clear one-time cause is far easier to explain than earnings that bounce around
          for no reason.
        </p>
        <p>
          <strong>Owner dependence matters most here.</strong> When assets are few and profit moves
          around, a buyer's main worry is whether everything walks out the door with you.{" "}
          <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
            Owner dependence
          </Link>{" "}
          explains how buyers read that risk. The fixes are mostly practical: write down how the
          work is done, spread customer relationships across your team, and keep books that tie out.{" "}
          <Link to="/guides/exit-readiness" className="font-semibold text-accent hover:underline">
            Exit readiness
          </Link>{" "}
          walks through the steps, and its{" "}
          <a
            href="/guides/exit-readiness#exit-readiness-checklist"
            className="font-semibold text-accent hover:underline"
          >
            checklist
          </a>{" "}
          is a good place to start.
        </p>
      </LegalSection>

      <LegalSection title="When you need a formal valuation">
        <p>
          A planning range is the right tool for thinking, preparing and talking with advisors. Some
          situations need a formal valuation from a certified appraiser, a CPA or a business broker,
          whichever the situation calls for:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>A lender, such as for an SBA loan, asks for one</li>
          <li>A partner buyout has to be priced under an agreement</li>
          <li>An estate or gift needs a formal opinion</li>
          <li>
            A divorce needs an independent value. Ask your attorney which kind of professional the
            court or the other side will accept.
          </li>
        </ul>
        <p>
          ValuRight is not a certified appraiser and does not issue loan, estate or divorce
          valuations. Free Preview will not satisfy a lender's formal requirement, a court, or a
          buy-sell agreement that calls for an independent appraisal. Use it as homework, so you
          walk into those conversations with clearer questions and cleaner numbers.
        </p>
      </LegalSection>

      <LegalSection title="What to do with the range">
        <p>
          Use it to decide whether you are ready to talk to a CPA or broker, which risks to fix
          first, and whether your retirement number and the business’s planning range are even in
          the same zip code. Then review assumptions with a qualified advisor before you set an
          asking price.
        </p>
        <p className="text-xs">{VALUATION_DISCLAIMER_SHORT}</p>
      </LegalSection>

      <LegalSection title="FAQ">
        {FAQS.map((f) => (
          <div key={f.q}>
            <p className="font-semibold text-foreground">{f.q}</p>
            <p className="mt-1">{f.a}</p>
          </div>
        ))}
        <p>
          More:{" "}
          <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
            What is SDE?
          </Link>{" "}
          ·{" "}
          <Link to="/methodology" className="font-semibold text-accent hover:underline">
            Methodology
          </Link>{" "}
          ·{" "}
          <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
            Owner dependence
          </Link>
        </p>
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
          <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
            Related: What is SDE?
          </Link>
          <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
            Related: Owner dependence
          </Link>
          <Link
            to="/what-is-my-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            Related: What is my business worth?
          </Link>
          <Link to="/methodology" className="font-semibold text-accent hover:underline">
            Related: Methodology
          </Link>
          <Link to="/guides" className="font-semibold text-accent hover:underline">
            All guides
          </Link>
        </div>
      </div>
    </PublicPageShell>
  );
}
