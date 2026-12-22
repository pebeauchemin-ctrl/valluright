import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { startStripeCheckout } from "@/lib/billing.functions";
import { ArrowRight, Check } from "lucide-react";
import { LegalSection, PublicPageShell } from "@/components/PublicPageShell";
import { PilotCta } from "@/components/PilotCta";
import { PlanComparisonMatrix } from "@/components/PlanComparisonMatrix";
import { COMMERCIAL_PLANS, FREE_TRIAL_LIMITS, buyerTeaserPolicy } from "@/lib/commercial-model";
import { SOFTWARE_APPLICATION_NODE } from "@/lib/software-application-ld";
import { trackPlanViewed, trackSignupStart } from "@/lib/marketing-analytics";
import { pageMeta } from "@/lib/page-meta";

// Single source for the visible FAQ and the FAQPage JSON-LD (kept 1:1).
const FAQS: { q: string; a: string }[] = [
  {
    q: "Is the free preview really free?",
    a: "Yes. Free Preview is $0, and no credit card is required. It includes the value dashboard, all seven valuation methods and the Health Score.",
  },
  {
    q: "What is the difference between Essentials and Exit Ready?",
    a: "Essentials is $99 per month and adds QuickBooks and Xero accounting integrations for ongoing tracking. Exit Ready is $249 per month and adds public buyer-safe teaser sharing, a private data room, advisor reviewer invitations and a buyer lead workflow.",
  },
  {
    q: "Do I need QuickBooks or Xero?",
    a: "No. Every plan includes manual entry and CSV financial import. Essentials and Exit Ready can also connect QuickBooks and Xero.",
  },
  {
    q: "Does my CPA or broker have to pay?",
    a: "No. Advisors invited by an Exit Ready owner can review and comment at no cost. Invited advisors access their owner’s review workspace for free.",
  },
  {
    q: "Is the ValuRight number a certified appraisal?",
    a: "No. It is a software-generated planning estimate only, not a certified appraisal, tax advice, legal advice, investment advice, or guaranteed sale price.",
  },
  {
    q: "What is the Exit Ready pilot?",
    a: "Help shape ValuRight and get 60 days of Exit Ready free We’re inviting 5 business owners and advisors to try our Exit Ready plan ($249/mo) at no cost and tell us honestly what works and what doesn’t. Free for 60 days in exchange for two recorded calls, a short survey, and permission to quote you (you approve it); 30% off for 12 months if you stay on. No card needed.",
  },
  {
    q: "Which valuation features are included in every plan?",
    a: "Every plan includes the value dashboard and all seven valuation methods, the Health Score, recommendations, and what-if scenarios, manual entry and CSV financial import, and in-app report preview and browser print.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: pageMeta({
      title: "ValuRight.ai Pricing: Free Preview, Essentials, Exit Ready",
      description: "ValuRight.ai pricing plans for business owners preparing a business for sale.",
      url: "https://valuright.ai/pricing",
    }),
    links: [{ rel: "canonical", href: "https://valuright.ai/pricing" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [SOFTWARE_APPLICATION_NODE],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqLd),
      },
    ],
  }),
  validateSearch: (search: Record<string, unknown>) => ({ checkout: typeof search.checkout === "string" ? search.checkout : undefined }),
  component: PricingPage,
});

function PricingPage() {
  const { user } = useAuth();
  const search = Route.useSearch();
  const checkout = useServerFn(startStripeCheckout);
  const begin = async (slug: string) => {
    if (!user) return;
    const result = await checkout({ data: { plan: slug as never } });
    window.location.assign(result.url);
  };

  useEffect(() => {
    if (user && search.checkout) void begin(search.checkout);
  }, [user, search.checkout]);

  useEffect(() => {
    trackPlanViewed();
  }, []);

  return (
    <PublicPageShell
      seoFooter
      eyebrow="Pricing"
      title="Start with a free preview, upgrade when sharing matters"
      description="Every paid capability shown below is tied to the active subscription. Invited advisors access their owner’s review workspace for free."
    >
      <PilotCta variant="compact" />
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-stretch [&>*]:min-w-0 [&>*]:flex-1">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-display text-xl font-semibold text-primary">Free Preview</h2>
          <p className="mt-1 text-xs text-muted-foreground">Explore your exit-readiness baseline</p>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="font-display text-4xl font-semibold text-primary">$0</span>
            <span className="text-sm text-muted-foreground">No credit card required</span>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-foreground">
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>Value dashboard and all seven valuation methods</span>
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>Health Score, recommendations, and what-if scenarios</span>
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>Manual entry and CSV financial import</span>
            </li>
            <li className="flex gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>In-app report preview and browser print</span>
            </li>
          </ul>
          <div className="mt-5 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs font-semibold text-muted-foreground">
            Buyer teaser: {FREE_TRIAL_LIMITS.buyerTeaser}
          </div>
          <Link
            to="/auth"
            search={{ mode: "signup" }}
            onClick={trackSignupStart}
            className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
          >
            Start your free valuation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {COMMERCIAL_PLANS.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-xl border p-6 ${
              plan.highlighted
                ? "border-accent bg-card shadow-lg ring-2 ring-accent/20"
                : "border-border bg-card"
            }`}
          >
            {plan.highlighted && (
              <div className="mb-3 inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
                Most popular
              </div>
            )}
            <h2 className="font-display text-xl font-semibold text-primary">{plan.name}</h2>
            <p className="mt-1 text-xs text-muted-foreground">{plan.who}</p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-display text-4xl font-semibold text-primary">{plan.price}</span>
              <span className="text-sm text-muted-foreground">{plan.sub}</span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-foreground">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{feature}</span>
                </li>
              ))}
              {plan.limits.map((limit) => (
                <li key={limit} className="flex gap-2 text-muted-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span>{limit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-xs font-semibold text-muted-foreground">
              Buyer teaser: {buyerTeaserPolicy(plan)}
            </div>
            {user ? (
              <button onClick={() => begin(plan.slug)} className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold transition ${
                plan.highlighted
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : "border border-border bg-card text-foreground hover:border-accent hover:text-accent"
              }`}>
                {plan.cta} <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link to="/auth" search={{ mode: "signup", plan: plan.slug }} onClick={trackSignupStart} className={`mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold transition ${
                plan.highlighted
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : "border border-border bg-card text-foreground hover:border-accent hover:text-accent"
              }`}>
                {plan.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        ))}
      </div>


      <PlanComparisonMatrix className="mt-14" />

      <LegalSection title="Which plan fits where you are" className="mt-14">
        <p>Start free; move to Essentials when you want your books connected and tracked over time; move to Exit Ready when you're ready to share with buyers and advisors.</p>
        <p><strong>Free Preview ($0).</strong> This plan fits an owner who is simply curious what the business might be worth and is still 1–5+ years out from any sale. Free Preview includes the value dashboard and all seven valuation methods, the Health Score, recommendations, and what-if scenarios. You can enter numbers by hand or use CSV financial import, and use the in-app report preview and browser print. The buyer teaser is a draft preview only on this plan; public sharing is gated to Exit Ready. For more on the number, read <a href="/what-is-my-business-worth" className="font-semibold text-accent hover:underline">What's my business worth?</a>.</p>
        <p><strong>Essentials ($99 per month).</strong> This plan fits an owner-operator who is working on the value of the business over time and keeps the books in QuickBooks or Xero. It includes an ongoing value dashboard, plus all seven valuation methods, the Health Score and recommendations, and what-if scenario modeling. What it adds over Free Preview is the QuickBooks and Xero accounting integrations. Manual CSV imports and in-app report preview stay available. The buyer teaser is still draft preview only.</p>
        <p><strong>Exit Ready ($249 per month).</strong> This plan fits an owner who is preparing to sell and needs a buyer teaser, a private data room and advisor review. It includes everything in Essentials, then adds public buyer-safe teaser sharing, a private data room, advisor reviewer invitations, and a buyer lead workflow. It is marked Most popular on the plan cards. If you expect to bring in a CPA, broker or attorney, Exit Ready is the plan that lets them review your work with you.</p>
      </LegalSection>

      <LegalSection title="What you get in the free preview">
        <p>Free Preview costs $0, with no credit card required.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong>Value dashboard and all seven valuation methods.</strong></li>
          <li><strong>Health Score, recommendations, and what-if scenarios.</strong></li>
          <li><strong>Manual entry and CSV financial import.</strong> You do not need QuickBooks or Xero to use Free Preview.</li>
          <li><strong>In-app report preview and browser print.</strong></li>
          <li><strong>Buyer teaser: draft preview only.</strong> Public sharing is gated to Exit Ready.</li>
        </ul>
        <p>Not included in Free Preview: the QuickBooks and Xero integrations, publishing a shareable buyer teaser and managing buyer leads, the private data room, and inviting a CPA, broker, or attorney to review. The Compare plans table shows which plan includes each.</p>
        <p>To learn what a planning range is, read <a href="/what-is-my-business-worth" className="font-semibold text-accent hover:underline">What's my business worth?</a>. To see how the seven methods work, read <a href="/methodology" className="font-semibold text-accent hover:underline">Methodology</a>.</p>
      </LegalSection>

      <LegalSection title="Inviting your CPA, broker or attorney">
        <p>On Exit Ready, you can invite a CPA, broker, or attorney to review. Advisors invited by an Exit Ready owner can review and comment at no cost, so your advisor does not need a paid plan of their own. Invited advisors access their owner’s review workspace for free.</p>
        <p>The Compare plans table lists "Invite a CPA, broker, or attorney to review" as Not included for Free Preview and Essentials, and Included for Exit Ready, with the note Always free for the invited advisor.</p>
        <p>For the steps of a sale and where advisors fit into them, read <a href="/guides/how-to-sell-my-business" className="font-semibold text-accent hover:underline">How to sell my business</a>. Before that review, you can work through the <a href="/guides/exit-readiness#exit-readiness-checklist" className="font-semibold text-accent hover:underline">exit readiness checklist</a> and bring the items it flags to the conversation.</p>
      </LegalSection>

      <LegalSection title="A planning range, not an appraisal">
        <p>ValuRight gives you a software planning range built from seven valuation methods. When you need a certified appraisal, for example for an SBA loan, an estate, a divorce or a partner dispute, hire a credentialed appraiser. ValuRight helps you get ready for that conversation. The <a href="/methodology" className="font-semibold text-accent hover:underline">Methodology</a> page explains how the planning range is put together.</p>
      </LegalSection>

      <section className="py-7" aria-labelledby="pricing-questions-heading">
        <h2 id="pricing-questions-heading" className="font-display text-xl font-semibold text-primary">Pricing questions</h2>
        <div className="mt-4 space-y-4">
          {FAQS.map((f) => (
            <div key={f.q} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-display text-lg font-semibold text-primary">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </PublicPageShell>
  );
}
