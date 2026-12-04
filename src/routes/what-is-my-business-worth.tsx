import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Sparkles, TrendingUp, ShieldCheck, Users, FileCheck } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { trackDemoClick, trackSignupStart } from "@/lib/marketing-analytics";
import { FooterEntityLine, FooterSeoLinks, RelatedLinksBlock } from "@/components/SeoLinks";
import { VALUATION_DISCLAIMER_SHORT } from "@/components/ValuationDisclaimer";
import { ORGANIZATION_REF } from "@/lib/site-entity";
import { pageMeta } from "@/lib/page-meta";

const PAGE_URL = "https://valuright.ai/what-is-my-business-worth";
const TITLE = "What Is My Business Worth? Free Planning Range | ValuRight";
const META =
  "Get a free planning range for your Main Street business in about 15 minutes. Health Score, what-if scenarios, and value drivers for owners 55+ — not a certified appraisal.";
// Planned ship date (Item 20). Re-bump all three (dateModified, visible Last updated, sitemap
// lastmod) on merge day if the page ships on a later date. datePublished stays 2026-09-09.
const SHIP_DATE_ISO = "2026-12-04";
const SHIP_DATE_LABEL = "December 4, 2026";
const LINK_CLS = "font-semibold text-accent hover:underline";

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${PAGE_URL}#webpage`,
  name: TITLE,
  headline: "What Is My Business Worth? Get a Free Planning Range",
  description: META,
  url: PAGE_URL,
  inLanguage: "en-US",
  datePublished: "2026-09-09",
  dateModified: SHIP_DATE_ISO,
  author: ORGANIZATION_REF,
  publisher: ORGANIZATION_REF,
  isPartOf: { "@id": "https://valuright.ai/#website" },
  mainEntityOfPage: PAGE_URL,
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this a certified appraisal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. It is a software-generated planning estimate to help you understand a range and value drivers before you talk to a CPA, broker, or appraiser.",
      },
    },
    {
      "@type": "Question",
      name: "How long does Free Preview take?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "About 15 minutes if you have recent financials handy.",
      },
    },
    {
      "@type": "Question",
      name: "Who is it for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Small-business owners — especially owners 55+ planning the next chapter — not Wall Street models.",
      },
    },
    {
      "@type": "Question",
      name: "SDE or EBITDA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Owner-operated Main Street businesses usually start with Seller’s Discretionary Earnings (SDE). Businesses that can run with hired management lean more on EBITDA. ValuRight shows both in context.",
      },
    },
    {
      "@type": "Question",
      name: "How is the planning range calculated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Free Preview runs seven valuation methods appropriate to your business category, then blends a headline planning range with confidence notes. Methods are shown for context; this page does not publish secret “weights.” Risk and quality factors (including owner involvement) can shift multiples within industry bands.",
      },
    },
    {
      "@type": "Question",
      name: "Is the $820K–$1.05M number on this page my valuation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. That block is sample preview UI (illustrative) from a sample report — not your valuation and not an average of other owners. Your range comes from your inputs after you start Free Preview.",
      },
    },
    {
      "@type": "Question",
      name: "What inputs matter most?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Earnings base and quality (often SDE for owner-operated shops), owner dependence / owner hours, customer concentration, documentation and management depth, recurring or repeatable revenue where it fits, and consistent financial history. Garbage in, garbage out — review odd add-backs with your CPA.",
      },
    },
    {
      "@type": "Question",
      name: "Free Preview vs a CPA, broker, or appraisal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Free Preview is homework: a planning range, Health Score, and what-if scenarios so you walk into advisor conversations with clearer questions. It does not replace a CPA, broker, attorney, or certified appraisal when a formal opinion or deal process requires one.",
      },
    },
  ],
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://valuright.ai/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "What is my business worth?",
      item: "https://valuright.ai/what-is-my-business-worth",
    },
  ],
};

export const Route = createFileRoute("/what-is-my-business-worth")({
  head: () => ({
    meta: pageMeta({
      title: "What Is My Business Worth? Free Planning Range | ValuRight",
      description: "Get a free planning range for your Main Street business in about 15 minutes. Health Score, what-if scenarios, and value drivers for owners 55+ — not a certified appraisal.",
      url: "https://valuright.ai/what-is-my-business-worth",
    }),
    links: [{ rel: "canonical", href: "https://valuright.ai/what-is-my-business-worth" }],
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
  component: WorthLanding,
});

function WorthLanding() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <BrandLogo size={40} withTagline />
          </Link>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#how-it-works" className="hover:text-foreground transition">
              How it works
            </a>
            <Link to="/pricing" search={{ checkout: undefined }} className="hover:text-foreground transition">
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
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-3 py-1 text-xs font-medium text-accent mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              Free Preview · No credit card
            </div>
            <p className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">
              What is my business worth?
            </p>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-primary leading-[1.05]">
              What Is My Business Worth? Get a Free Planning Range
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Most small businesses are worth a range, not one number: usually a multiple of
              Seller's Discretionary Earnings (SDE) for owner-run shops, or EBITDA when a manager
              runs it, moved up or down by risks like owner dependence and customer concentration.
              ValuRight's Free Preview estimates that planning range in about 15 minutes.
            </p>
            <p className="mt-3 max-w-xl text-base text-muted-foreground leading-relaxed">
              It is a planning estimate, not a certified appraisal, and not a guaranteed sale
              price.
            </p>
            <p className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">
              See a planning range, a Health Score for what may be holding the number down, and
              what-if scenarios — useful homework before you talk to a CPA or broker.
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
                Free Preview <ArrowRight className="h-4 w-4" />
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
              Planning estimate for owners 55+ — not Wall Street, not a certified appraisal, not a
              guaranteed sale price.
            </p>
          </div>
        </div>
      </section>

      <ContentSection title="How to figure out what your business is worth: 4 steps" alt>
        <p>
          If you want a number you can use, do not start with a rumor or a single rule of thumb.
          Work through four steps. What you get is a planning range, not one exact price.
        </p>
        <p>
          <B>1. Find your earnings base, with honest add-backs.</B> For an owner-run shop, start
          with Seller's Discretionary Earnings (SDE). That is profit, plus the owner's pay, and the
          perks and one-time costs a buyer would not have to repeat. For a business that already
          runs with a hired manager, EBITDA is often the better base. EBITDA is earnings before
          interest, taxes, depreciation and amortization, after a normal manager's pay is already in
          the costs. Be honest about add-backs. A personal car or a one-time legal bill may belong.
          Everyday costs you will still have after a sale do not. If you work in the business and
          pay yourself little, a buyer still has to pay someone to do that work. Put a fair cost for
          that work into the numbers. See{" "}
          <Link to="/guides/sde-explained" className={LINK_CLS}>
            What is SDE?
          </Link>{" "}
          for a plain walkthrough.
        </p>
        <p>
          <B>2. Pick a multiple band for your industry and size.</B> Buyers often think in terms of
          a multiple of that earnings base. The band depends on your industry, and on how large and
          transferable the business is. This page does not publish multiples, bands or tables. Those
          figures change, and a single posted number would mislead you. A broker or valuation
          professional who works in your industry can talk about current ranges. ValuRight Free
          Preview does not ask you to pick a multiple. It builds a planning range from seven methods
          so you can see more than one view side by side.
        </p>
        <p>
          <B>3. Adjust it for risk.</B> Two businesses with similar earnings can be worth very
          different amounts. Buyers look at how many hours you still work. They look at how much
          revenue sits with your top customers. They look at whether the books are clean and
          complete. They look at how much of the work is recurring or repeatable. And they look at
          whether earnings are rising, flat or falling. Higher risk usually means a lower place in
          the range. Lower risk usually means a stronger one. None of that shows up in a single "X
          times earnings" shortcut.
        </p>
        <p>
          <B>4. Cross-check with a second method.</B> Do not rely on earnings alone. An asset-based
          view looks at what the equipment, inventory and other assets are worth, minus debts. A
          revenue method can be a useful check in some categories. A cap rate — a rate of return
          applied to income — can fit income property or certain real-estate-heavy operations. If
          two methods land far apart, find out why before you set an asking price. The longer
          walkthrough is in{" "}
          <Link to="/guides/how-to-value-a-small-business" className={LINK_CLS}>
            How to value a small business
          </Link>
          .
        </p>
      </ContentSection>

      <ContentSection title="What buyers actually pay for">
        <p>
          Buyers pay for cash flow they can keep after you leave, and for risk they can live with.
          They are not paying for how hard you work today. They are not paying for a name on the
          door that only you can back up.
        </p>
        <p>
          Transferable cash flow is the money a new owner can expect to earn after paying a normal
          wage for the work you do today. If the cash only shows up because you work long weeks, or
          because customers buy from you personally, a buyer will not treat all of it as theirs.
          Lower risk makes that cash more believable. Higher risk makes a buyer pay less, or ask for
          a longer handoff.
        </p>
        <h3 className="font-display text-xl font-semibold text-primary">
          What tends to raise value
        </h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>Earnings that continue without you in every job</li>
          <li>Customers and revenue that are not tied to one relationship</li>
          <li>Records a buyer can trust: clean P&amp;Ls, tax returns and a clear add-back list</li>
          <li>Recurring or repeatable work, not only one-off jobs</li>
          <li>
            A team, or a documented way of running the work, so a new owner is not starting from a
            blank page
          </li>
          <li>A stable or rising earnings trend</li>
        </ul>
        <h3 className="font-display text-xl font-semibold text-primary">
          What tends to lower value
        </h3>
        <ul className="list-disc space-y-2 pl-5">
          <li>Owner dependence — you are the rainmaker, and the playbook lives in your head</li>
          <li>A large share of revenue from one or two customers</li>
          <li>Messy or incomplete books</li>
          <li>Heavy reliance on you for hours, licenses or key accounts</li>
          <li>Earnings that are falling, or that bounce around with no clear cause</li>
          <li>Equipment, leases or real estate that are unsettled or hard to transfer</li>
        </ul>
        <p>
          If the number you have in mind is higher than what a buyer offers, start with those gaps.{" "}
          <Link to="/guides/owner-dependence" className={LINK_CLS}>
            Owner dependence
          </Link>{" "}
          is often the main one.{" "}
          <Link to="/guides/exit-readiness" className={LINK_CLS}>
            Exit readiness
          </Link>{" "}
          is how you work on them before you go to market.
        </p>
      </ContentSection>

      <ContentSection title="Rules of thumb vs a planning range" alt>
        <p>
          A rule of thumb is a single shortcut, such as "X times earnings" or "X times sales." It is
          easy to remember. It is also easy to get wrong.
        </p>
        <p>
          Those shortcuts skip the work above. They do not ask whether earnings were cleaned up
          honestly. They do not ask how much of the business depends on you. They do not ask whether
          one customer is too important. They do not ask whether the next owner can keep the work. A
          "times sales" shortcut is especially shaky, because sales say nothing about profit or
          risk. Two shops in the same trade can have the same sales and very different values.
        </p>
        <p>
          A planning range is more useful than one number. It comes from more than one method, then
          moves with risk. It is still an estimate. It is not a promise and not an appraisal. It is
          a range you can take to a CPA or broker and test.
        </p>
        <p>
          ValuRight Free Preview builds that kind of range from seven methods. The methods, and the
          way they are combined, are explained on the{" "}
          <Link to="/methodology" className={LINK_CLS}>
            methodology
          </Link>{" "}
          page. This page does not publish multiples, rules of thumb or comparison tables.
        </p>
      </ContentSection>

      <section className="border-t border-border/60">
        <div className="mx-auto max-w-md px-6 py-16">
          <div className="relative rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.28_0.07_250)] p-1 shadow-2xl">
            <div className="rounded-[14px] bg-card p-6">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Estimated value range
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">
                  <TrendingUp className="h-3 w-3" /> Free Preview
                </span>
              </div>
              <div className="font-display text-3xl font-semibold text-primary mt-2">
                $820K <span className="text-muted-foreground font-normal">–</span> $1.05M
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Sample preview (illustrative).</strong> This
                $820K–$1.05M block is example UI from a sample report — not your valuation and not
                an average of other owners. Your range comes from your inputs.
              </p>
              <div className="mt-4 h-2 rounded-full bg-secondary overflow-hidden">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-accent to-gold" />
              </div>
              <ul className="mt-6 space-y-3 text-sm text-foreground">
                {[
                  "Planning range from multiple methods, not a single rule of thumb",
                  "Health Score out of 100 + prioritized recommendations",
                  "What-if scenarios: reduce owner hours, add recurring revenue, document SOPs",
                  "Built for owner-operators planning the next chapter",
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
            Software-generated planning estimate. Review with your CPA or broker before you set
            an asking price.
          </p>
        </div>
      </section>

      <ContentSection title="Using a free business valuation calculator: what to have ready" alt>
        <p>
          A free calculator only helps if the inputs are real. Set aside about 15 minutes, and
          gather:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Three years of P&amp;Ls or tax returns, not just last year's total. One year can be a
            fluke. Three years show a pattern.
          </li>
          <li>
            What you pay yourself, plus perks the business covers — a car, insurance, a family
            member on payroll, or a one-time cost that will not repeat
          </li>
          <li>
            Your top-customer share: how much of your revenue sits with your largest customers
          </li>
          <li>
            How many hours you work in the business each week, and what would break if you stepped
            back
          </li>
          <li>
            A simple list of equipment, and a note on whether you own or lease the real estate
          </li>
        </ul>
        <p>
          You do not need a formal appraisal packet. You do need numbers you can stand behind. If an
          add-back is a guess, mark it and review it with your CPA.
        </p>
        <p>
          ValuRight Free Preview is $0 and does not ask for a credit card. It uses those inputs to
          estimate a planning range from seven methods, plus a Health Score for what may be holding
          the number down, and what-if scenarios you can test. It is homework, not a certified
          appraisal.
        </p>
      </ContentSection>

      <ContentSection title="When you need more than a calculator">
        <p>
          A planning range is the right tool for thinking, preparing and talking with advisors. It
          is not the right tool for every situation.
        </p>
        <p>
          You should work with a certified appraiser, a CPA or a broker — not a calculator alone —
          when:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>A lender needs a formal valuation for an SBA loan</li>
          <li>A partner buyout has to be priced under an agreement</li>
          <li>An estate, gift or divorce process requires a formal opinion</li>
        </ul>
        <p>
          ValuRight does not provide certified appraisals, loan valuations, or estate or divorce
          opinions. Free Preview will not satisfy a court, a lender's formal requirement, or a
          buy-sell that calls for an independent appraisal. Use it as homework so you walk into
          those conversations with clearer questions and cleaner numbers.
        </p>
        <p>
          If you are only thinking about a future sale, a planning range is the right place to
          start. Get the formal opinion when the situation requires it, not before you understand
          your own numbers. If you are planning a sale, read{" "}
          <Link to="/guides/how-to-sell-my-business" className={LINK_CLS}>
            How to sell my small business
          </Link>
          . If retirement is the reason you are asking what the business is worth, see{" "}
          <Link to="/guides/exit-strategy-retirement" className={LINK_CLS}>
            Business exit strategy for retirement
          </Link>
          .
        </p>
      </ContentSection>

      <section id="how-it-works" className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">How it works</p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-primary">
              Three steps to a confident exit
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Step
              n="1"
              title="Tell us about your business"
              desc="Industry, owner involvement, customers, and three years of financials. Takes about 15 minutes."
            />
            <Step
              n="2"
              title="See your value range"
              desc="Seven valuation methods, a Health Score out of 100, and a clear picture of what buyers will care about."
            />
            <Step
              n="3"
              title="Improve exit readiness"
              desc="Prioritized recommendations and a what-if builder that shows how each change may affect the planning range."
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">Plans</p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-primary">
              Free Preview vs paid
            </h2>
          </div>
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            <PlanCard
              name="Free Preview"
              price="$0"
              sub="No credit card"
              features={[
                "All seven methods",
                "Health Score, recommendations, what-if",
                "Manual/CSV entry",
              ]}
              cta="Start your free valuation"
              to="/auth"
              search={{ mode: "signup" as const }}
              highlighted
            />
            <PlanCard
              name="Essentials"
              price="$99"
              sub="/mo"
              features={["Adds QuickBooks/Xero"]}
              cta="See pricing"
              to="/pricing"
              search={{ checkout: undefined }}
            />
            <PlanCard
              name="Exit Ready"
              price="$249"
              sub="/mo"
              features={["Buyer teaser, data room, advisor review"]}
              cta="See pricing"
              to="/pricing"
              search={{ checkout: undefined }}
            />
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/pricing"
              search={{ checkout: undefined }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
            >
              See full pricing <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent">
                Why the number feels wrong
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-primary">
                Owner dependence often explains the gap
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Many owners are surprised when a buyer&apos;s view is lower than &ldquo;what I think
                it&apos;s worth.&rdquo; A common reason is{" "}
                <Link
                  to="/guides/owner-dependence"
                  className="font-semibold text-accent hover:underline"
                >
                  owner dependence
                </Link>{" "}
                — if you are the rainmaker and the playbook lives in your head, buyers discount the
                price or demand a longer transition. ValuRight&apos;s Health Score surfaces that risk
                early.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to="/guides/owner-dependence"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
                >
                  Read: Owner dependence <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/auth"
                  search={{ mode: "signup" }}
              onClick={trackSignupStart}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent/90 transition shadow-sm"
                >
                  Start your free valuation <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 grid gap-4">
              <Feature
                icon={<TrendingUp className="h-5 w-5" />}
                title="Seven valuation methods"
                desc={
                  <>
                    SDE, EBITDA, revenue, DCF, asset-based, comps, and cap rate where it fits.
                    Details:{" "}
                    <Link to="/methodology" className="font-semibold text-accent hover:underline">
                      Methodology
                    </Link>
                    .
                  </>
                }
              />
              <Feature
                icon={<ShieldCheck className="h-5 w-5" />}
                title="Health Score"
                desc={
                  <>
                    See what may be holding the number down before you talk to buyers.{" "}
                    <Link
                      to="/guides/exit-readiness"
                      className="font-semibold text-accent hover:underline"
                    >
                      Exit readiness &amp; Health Score
                    </Link>
                    .
                  </>
                }
              />
              <Feature
                icon={<Users className="h-5 w-5" />}
                title="Built for Main Street"
                desc="Owner-operators planning the next chapter — not Wall Street models."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border/60">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-primary">
              Common questions
            </h2>
          </div>
          <div className="space-y-6">
            <Faq
              q="Is this a certified appraisal?"
              a="No. It is a software-generated planning estimate to help you understand a range and value drivers before you talk to a CPA, broker, or appraiser."
            />
            <Faq
              q="How long does Free Preview take?"
              a="About 15 minutes if you have recent financials handy."
            />
            <Faq
              q="Who is it for?"
              a="Small-business owners — especially owners 55+ planning the next chapter — not Wall Street models."
            />
            <Faq
              q="SDE or EBITDA?"
              a={
                <>
                  Owner-operated Main Street businesses usually start with Seller’s Discretionary
                  Earnings (SDE). Businesses that can run with hired management lean more on EBITDA.
                  ValuRight shows both in context. More:{" "}
                  <Link
                    to="/guides/sde-explained"
                    className="font-semibold text-accent hover:underline"
                  >
                    SDE explained
                  </Link>
                  .
                </>
              }
            />
            <Faq
              q="How is the planning range calculated?"
              a={
                <>
                  Free Preview runs <strong>seven valuation methods</strong> appropriate to your
                  business category, then blends a headline planning range with confidence notes.
                  Methods are shown for context; this page does <strong>not</strong> publish secret
                  &ldquo;weights.&rdquo; Risk and quality factors (including owner involvement) can
                  shift multiples within industry bands. See{" "}
                  <Link to="/methodology" className="font-semibold text-accent hover:underline">
                    Methodology
                  </Link>
                  .
                </>
              }
            />
            <Faq
              q="Is the $820K–$1.05M number on this page my valuation?"
              a={
                <>
                  No. That block is <strong>sample preview UI (illustrative)</strong> from a sample
                  report — not your valuation and not an average of other owners. Your range comes
                  from your inputs after you start Free Preview. You can also{" "}
                  <Link to="/demo" onClick={trackDemoClick} className="font-semibold text-accent hover:underline">
                    see a sample report
                  </Link>
                  .
                </>
              }
            />
            <Faq
              q="What inputs matter most?"
              a="Earnings base and quality (often SDE for owner-operated shops), owner dependence / owner hours, customer concentration, documentation and management depth, recurring or repeatable revenue where it fits, and consistent financial history. Garbage in, garbage out — review odd add-backs with your CPA."
            />
            <Faq
              q="Free Preview vs a CPA, broker, or appraisal?"
              a={
                <>
                  Free Preview is homework: a planning range, Health Score, and what-if scenarios so
                  you walk into advisor conversations with clearer questions. It does{" "}
                  <strong>not</strong> replace a CPA, broker, attorney, or certified appraisal when a
                  formal opinion or deal process requires one.
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <FileCheck className="mx-auto h-8 w-8 text-accent" />
          <h2 className="mt-4 font-display text-3xl font-semibold text-primary">
            Ready to see your planning range?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Start your free valuation in minutes — no credit card required.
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
          <p className="mt-6 text-sm text-muted-foreground">
            Own an{" "}
            <Link to="/what-is-my-rv-park-worth" className="font-semibold text-accent hover:underline">
              RV park or campground
            </Link>
            ? See how parks are valued, step by step.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            HVAC or heating &amp; cooling? See{" "}
            <Link to="/what-is-my-hvac-business-worth" className="font-semibold text-accent hover:underline">
              What is my HVAC business worth?
            </Link>
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Own a dental practice? See{" "}
            <Link to="/what-is-my-dental-practice-worth" className="font-semibold text-accent hover:underline">
              What is my dental practice worth?
            </Link>
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Own a plumbing business? See{" "}
            <Link to="/what-is-my-plumbing-business-worth" className="font-semibold text-accent hover:underline">
              What is my plumbing business worth?
            </Link>
            .{" "}
            Run a landscaping or lawn care company? See{" "}
            <Link to="/what-is-my-landscaping-business-worth" className="font-semibold text-accent hover:underline">
              What is my landscaping or lawn care business worth?
            </Link>
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Own an insurance agency? See{" "}
            <Link to="/what-is-my-insurance-agency-worth" className="font-semibold text-accent hover:underline">
              What is my insurance agency worth?
            </Link>
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Own a mobile home park? See{" "}
            <Link to="/what-is-my-mobile-home-park-worth" className="font-semibold text-accent hover:underline">
              What is my mobile home park worth?
            </Link>
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Own an accounting, CPA, bookkeeping or tax practice? See{" "}
            <Link to="/what-is-my-accounting-practice-worth" className="font-semibold text-accent hover:underline">
              What is my accounting practice worth?
            </Link>
            .
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link to="/what-is-my-rv-park-worth" className="font-semibold text-accent hover:underline">
              What is my RV park worth?
            </Link>
            <Link to="/what-is-my-hvac-business-worth" className="font-semibold text-accent hover:underline">
              What is my HVAC business worth?
            </Link>
            <Link to="/what-is-my-dental-practice-worth" className="font-semibold text-accent hover:underline">
              What is my dental practice worth?
            </Link>
            <Link to="/guides/exit-readiness" className="font-semibold text-accent hover:underline">
              Exit readiness
            </Link>
            <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
              SDE explained
            </Link>
            <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
              Owner dependence
            </Link>
            <Link to="/methodology" className="font-semibold text-accent hover:underline">
              Methodology
            </Link>
            <Link
              to="/pricing"
              search={{ checkout: undefined }}
              className="font-semibold text-accent hover:underline"
            >
              Pricing
            </Link>
            <Link to="/guides" className="font-semibold text-accent hover:underline">
              Guides
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">{VALUATION_DISCLAIMER_SHORT}</p>
        </div>
      </section>

      <RelatedLinksBlock current="/what-is-my-business-worth" />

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

function ContentSection({
  title,
  alt,
  children,
}: {
  title: string;
  alt?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={`border-t border-border/60${alt ? " bg-secondary/40" : ""}`}>
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="font-display text-3xl font-semibold text-primary">{title}</h2>
        <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

const B = ({ children }: { children: React.ReactNode }) => (
  <strong className="text-foreground">{children}</strong>
);

function Step({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div>
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-display font-semibold">
        {n}
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}

function Feature({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
        {icon}
      </div>
      <h3 className="mt-3 font-display text-lg font-semibold text-primary">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="font-display text-lg font-semibold text-primary">{q}</h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a}</p>
    </div>
  );
}

function PlanCard({
  name,
  price,
  sub,
  features,
  cta,
  to,
  search,
  highlighted,
}: {
  name: string;
  price: string;
  sub: string;
  features: string[];
  cta: string;
  to: "/auth" | "/pricing";
  search: { mode: "signup" } | { checkout: undefined };
  highlighted?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-6 ${
        highlighted
          ? "border-accent bg-card shadow-lg ring-2 ring-accent/20"
          : "border-border bg-card"
      }`}
    >
      <h3 className="font-display text-xl font-semibold text-primary">{name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-display text-3xl font-semibold text-primary">{price}</span>
        <span className="text-sm text-muted-foreground">{sub}</span>
      </div>
      <ul className="mt-5 space-y-2 text-sm text-foreground">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        to={to}
        search={search}
        onClick={to === "/auth" ? trackSignupStart : undefined}
        className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold transition ${
          highlighted
            ? "bg-accent text-accent-foreground hover:bg-accent/90"
            : "border border-border bg-card text-foreground hover:border-accent hover:text-accent"
        }`}
      >
        {cta} <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
