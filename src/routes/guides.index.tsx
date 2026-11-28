import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PublicPageShell } from "@/components/PublicPageShell";
import { trackSignupStart } from "@/lib/marketing-analytics";
import { pageMeta } from "@/lib/page-meta";

export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: pageMeta({
      title: "Owner Guides: Value, Exit & Readiness | ValuRight",
      description: "Practical guides for Main Street owners 55+ — how to value a small business, SDE, owner dependence, exit readiness & Health Score, exit strategy, and how to sell.",
      url: "https://valuright.ai/guides",
    }),
    links: [{ rel: "canonical", href: "https://valuright.ai/guides" }],
  }),
  component: GuidesHub,
});

const GUIDES = [
  {
    to: "/what-is-my-business-worth" as const,
    title: "What is my business worth?",
    blurb: "Free planning range (tool page)",
  },
  {
    to: "/what-is-my-rv-park-worth" as const,
    title: "What is my RV park worth?",
    blurb: "Free planning range for parks & campgrounds (tool page)",
  },
  {
    to: "/what-is-my-hvac-business-worth" as const,
    title: "What is my HVAC business worth?",
    blurb: "Free planning range for heating & cooling shops (tool page)",
  },
  {
    to: "/what-is-my-dental-practice-worth" as const,
    title: "What is my dental practice worth?",
    blurb: "Free planning range for owner-dentists (tool page)",
  },
  {
    to: "/what-is-my-plumbing-business-worth" as const,
    title: "What is my plumbing business worth?",
    blurb: "Free planning range for plumbing owners (tool page)",
  },
  {
    to: "/what-is-my-landscaping-business-worth" as const,
    title: "What is my landscaping or lawn care business worth?",
    blurb: "How landscaping and lawn care businesses are valued for owners 55+ (tool page)",
  },
  {
    to: "/what-is-my-insurance-agency-worth" as const,
    title: "What is my insurance agency worth?",
    blurb: "Free planning range for insurance agency owners (tool page)",
  },
  {
    to: "/what-is-my-mobile-home-park-worth" as const,
    title: "What is my mobile home park worth?",
    blurb: "Free planning range for mobile home park owners (tool page)",
  },
  {
    to: "/what-is-my-accounting-practice-worth" as const,
    title: "What is my accounting practice worth?",
    blurb: "Free planning range for accounting practice owners (tool page)",
  },
  {
    to: "/guides/how-to-value-a-small-business" as const,
    title: "How to value a small business",
    blurb: "SDE, multiples, and what moves the range",
  },
  {
    to: "/guides/sde-explained" as const,
    title: "What is SDE?",
    blurb: "Seller’s Discretionary Earnings for Main Street",
  },
  {
    to: "/guides/owner-dependence" as const,
    title: "Owner dependence",
    blurb: "Why buyers discount when the business is still a job you own",
  },
  {
    to: "/guides/exit-readiness" as const,
    title: "Exit readiness & Health Score",
    blurb: "Printable checklist, what buyers mean by ready to sell, and how ValuRight scores it",
  },
  {
    to: "/guides/exit-strategy-retirement" as const,
    title: "Business exit strategy for retirement",
    blurb: "Timeline, value drivers, and runway for owners 55+",
  },
  {
    to: "/guides/how-to-sell-my-business" as const,
    title: "How to sell my business",
    blurb: "Owner checklist before you list or take meetings",
  },
];

function GuidesHub() {
  return (
    <PublicPageShell
      heroCta
      seoFooter
      eyebrow="Owner’s guides"
      title="Owner guides"
      description="Practical homework for Main Street owners 55+ planning the next chapter — valuation, SDE, owner dependence, exit readiness / Health Score, exit strategy, and selling readiness. Planning estimates, not certified appraisals."
      updated="September 22, 2026"
    >
      <div className="mb-8 flex flex-wrap gap-3">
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
          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition"
        >
          See a sample
        </Link>
        <Link
          to="/what-is-my-business-worth"
          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition"
        >
          What is my business worth?
        </Link>
      </div>

      <ul className="space-y-4">
        {GUIDES.map((g) => (
          <li key={g.to}>
            <Link
              to={g.to}
              className="block rounded-xl border border-border bg-card p-5 transition hover:border-accent hover:shadow-sm"
            >
              <p className="font-display text-lg font-semibold text-primary">{g.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{g.blurb}</p>
            </Link>
          </li>
        ))}
      </ul>
    </PublicPageShell>
  );
}
