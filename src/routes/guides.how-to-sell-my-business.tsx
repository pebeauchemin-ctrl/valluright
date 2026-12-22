import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { LegalSection, PublicPageShell } from "@/components/PublicPageShell";
import { trackDemoClick, trackSignupStart } from "@/lib/marketing-analytics";
import { VALUATION_DISCLAIMER_SHORT } from "@/components/ValuationDisclaimer";
import { ORGANIZATION_REF } from "@/lib/site-entity";
import { pageMeta } from "@/lib/page-meta";

// Ship date (Item 22). dateModified, visible Last updated and this URL's sitemap lastmod all use it.
const SHIP_DATE_ISO = "2026-12-22";
const SHIP_DATE_LABEL = "December 22, 2026";

const webPageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://valuright.ai/guides/how-to-sell-my-business#webpage",
  name: "How to Sell My Business: Owner Checklist | ValuRight",
  headline: "How to Sell My Business (Owner Checklist)",
  description:
    "A practical checklist to prepare and sell a small business — clean numbers, reduce owner dependence, and know your planning range before you go to market.",
  url: "https://valuright.ai/guides/how-to-sell-my-business",
  inLanguage: "en-US",
  datePublished: "2026-09-15",
  dateModified: SHIP_DATE_ISO,
  author: ORGANIZATION_REF,
  publisher: ORGANIZATION_REF,
  mainEntityOfPage: "https://valuright.ai/guides/how-to-sell-my-business",
};

// Single source for the visible FAQ and the FAQPage JSON-LD (kept 1:1).
const FAQS: { q: string; a: string }[] = [
  {
    q: "How long does it take to sell a small business?",
    a: "It varies widely by industry, size, asking price, and readiness. Preparation time (books, dependence, documentation) is often the part owners control most — start that before you go to market.",
  },
  {
    q: "Should I tell employees I might sell?",
    a: "Timing and messaging are sensitive. Many owners wait until a serious process is underway and they have advisor guidance. When in doubt, ask your attorney or advisor before broad announcements.",
  },
  {
    q: "Do I need an appraisal to sell?",
    a: "Not always for a Main Street negotiated sale — but lenders, partners, or specific deal structures may require formal valuation work. ValuRight is a planning estimate, not a certified appraisal.",
  },
  {
    q: "What should I do this week?",
    a: "Gather recent financials, run a Free Preview planning range, and write down the top three ways the business depends on you. That gives you a concrete punch list.",
  },
  {
    q: "How do I sell a one-person / owner-only business?",
    a: "Same checklist as any small sale — clean numbers, a planning range, and a transition story — with higher owner-dependence risk. Document the playbook, introduce a second face to customers if you can, and be eyes-open about transition length. We do not publish an invented discount for owner-only shops.",
  },
  {
    q: "Broker vs DIY vs advisor-led — how do I choose?",
    a: "Match the path to complexity, privacy needs, and how much process you want to run yourself. Preparation (range, books, dependence punch list) helps every path. This is not a “broker near me” directory.",
  },
  {
    q: "What should be ready before buyer meetings?",
    a: "A planning range, clean financials, an owner-dependence punch list, and at least a draft operating playbook. Start with Free Preview or review a sample first.",
  },
  {
    q: "What is an LOI, in plain English?",
    a: "A letter of intent is a serious-interest document that often appears before full diligence and a purchase agreement. It is not legal advice — use an attorney before you sign anything.",
  },
  {
    q: "Free Preview vs Exit Ready when I’m selling?",
    a: "Free Preview ($0) is homework: planning range and risk orientation. Exit Ready ($249/mo) is the deeper exit-focused plan on Pricing — use it when you are packaging for advisors or a process, not as a substitute for counsel.",
  },
  {
    q: "Can I sell my business without a broker?",
    a: "Yes. You take on the work a broker would do: finding and screening buyers, keeping the sale confidential, pricing, negotiating and managing diligence. It tends to work best when you already have a likely buyer, such as an employee, a competitor, a customer or a family member. Use an attorney and a CPA either way.",
  },
  {
    q: "Can I sell my business to my employees?",
    a: "Yes. It usually happens through seller financing, a bank or SBA loan to the buyer, or an employee ownership plan for larger companies. The buyer has to be able to run the business, and the numbers have to support the payments. Agree your role during the handover before you sign anything.",
  },
  {
    q: "How do I figure out how much to sell my business for?",
    a: "Start with a planning range based on earnings and risk, then set the asking price inside it. How ready the business is and the terms you will accept decide where. A planning range is not an appraisal, so have a CPA or broker check it first.",
  },
  {
    q: "What taxes do I pay when I sell my business?",
    a: "It depends on whether you sell assets or the company itself, how the price is split, how you are paid and your state. This is not tax advice. Ask a CPA before you sign a letter of intent, because the after-tax amount can differ a lot from the price.",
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
      name: "How to sell my business",
      item: "https://valuright.ai/guides/how-to-sell-my-business",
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

export const Route = createFileRoute("/guides/how-to-sell-my-business")({
  head: () => ({
    meta: pageMeta({
      title: "How to Sell My Business: Owner Checklist | ValuRight",
      description:
        "A practical checklist to prepare and sell a small business — clean numbers, reduce owner dependence, and know your planning range before you go to market.",
      url: "https://valuright.ai/guides/how-to-sell-my-business",
    }),
    links: [
      {
        rel: "canonical",
        href: "https://valuright.ai/guides/how-to-sell-my-business",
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
  component: HowToSellGuide,
});

function HowToSellGuide() {
  return (
    <PublicPageShell
      heroCta
      seoFooter
      relatedLinksFor="/guides/how-to-sell-my-business"
      eyebrow="Owner’s guide"
      title="How to Sell My Business (Owner Checklist)"
      description="“How do I sell my business?” usually means three jobs at once: know a defensible range, make the company transferable, and choose a go-to-market path. This checklist is for Main Street owners — especially owners 55+ — who want to prepare before they list or take meetings."
      answer="To sell your small business, know a defensible value range, make the company able to run without you, clean up your financials, and then choose a sale path: a business broker, a buyer you find yourself, or an insider such as family or a key employee. Do that preparation before you list or take buyer meetings."
      updated={SHIP_DATE_LABEL}
    >
      <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
        This is <strong>not</strong> a “broker near me” funnel. Paths differ. Preparation does not.
      </p>

      <LegalSection title="Get your number first">
        <p>
          Start with a <strong>planning range</strong>, not a single hopeful asking price. Run Free
          Preview or work with your CPA on an earnings base (often SDE for owner-operated
          businesses). Cross-check more than one method so you are not hostage to one rule of thumb.
        </p>
        <p>
          Output you want: a range, the drivers that move it, and a short list of risks buyers will
          price. Begin:{" "}
          <Link
            to="/what-is-my-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            What is my business worth?
          </Link>{" "}
          · deeper methods:{" "}
          <Link
            to="/guides/how-to-value-a-small-business"
            className="font-semibold text-accent hover:underline"
          >
            How to value a small business
          </Link>{" "}
          ·{" "}
          <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
            SDE explained
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Clean the financials">
        <p>Buyers buy confidence in the numbers.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Consistent P&amp;Ls and balance sheets (ideally multi-year)</li>
          <li>Clear owner compensation and personal expenses</li>
          <li>Honest, documented add-backs only</li>
          <li>Separate personal from business spend going forward</li>
          <li>Be ready to explain one-time items</li>
        </ul>
        <p>Messy books slow deals and invite discounts. Clean books speed diligence.</p>
      </LegalSection>

      <LegalSection title="Reduce owner dependence">
        <p>
          If revenue, relationships, or know-how leave when you leave, expect a thinner buyer pool
          or a longer transition. Practical moves:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Document top recurring processes</li>
          <li>Put a second face on key accounts well before a sale</li>
          <li>Hire or promote day-to-day ops coverage</li>
          <li>Test real time away from the business</li>
        </ul>
        <p>
          Details:{" "}
          <Link to="/guides/owner-dependence" className="font-semibold text-accent hover:underline">
            Owner dependence
          </Link>
          . Plan months to years — not a week before listing.
        </p>
      </LegalSection>

      <LegalSection title="Document the playbook">
        <p>
          Write down (or record) how work actually gets done: sales, fulfillment/service, pricing,
          vendors, hiring basics, and monthly financial routines. A buyer is purchasing an asset
          they can operate — not your memory.
        </p>
        <p>
          Walk through the same questions a buyer will on the{" "}
          <Link to="/guides/exit-readiness" className="font-semibold text-accent hover:underline">
            exit readiness checklist
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Decide path (broker, advisor, DIY)">
        <p>Common paths:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Business broker / M&amp;A advisor</strong> — marketed process, broader reach;
            fees and fit vary
          </li>
          <li>
            <strong>Advisor-led or CPA-introduced</strong> — quieter conversations
          </li>
          <li>
            <strong>DIY / direct</strong> — possible for simple situations; you still need legal and
            tax help
          </li>
        </ul>
        <p>
          Choose based on complexity, privacy, and how much process you want to run yourself.
          Preparation (range, books, dependence, playbook) helps <strong>every</strong> path. Avoid
          optimizing for “broker near me” intent — keep the focus on readiness and Free Preview.
        </p>
      </LegalSection>

      <LegalSection title="How much to sell my business for: from planning range to asking price">
        <p>
          Start with a planning range built on earnings, then set your asking price inside it. Where
          you land depends on how ready the business is and what terms you will accept.
        </p>
        <p>
          <Link
            to="/guides/how-to-value-a-small-business"
            className="font-semibold text-accent hover:underline"
          >
            How to value a small business
          </Link>{" "}
          walks through the method,{" "}
          <Link to="/guides/sde-explained" className="font-semibold text-accent hover:underline">
            What is SDE?
          </Link>{" "}
          explains the earnings number most Main Street buyers start from (usually SDE if you run
          the business, EBITDA if a manager does), and{" "}
          <Link
            to="/what-is-my-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            What is my business worth?
          </Link>{" "}
          gives you a first range.
        </p>
        <p>
          <strong>Range first, price second.</strong> The range shows what the business can support.
          The asking price is a choice you make inside it. Two things move that choice:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Readiness.</strong> Clean books, a written playbook and an owner who can step
            back justify asking toward the upper part of the range. Thin records, or a business that
            stalls without you, point lower.
          </li>
          <li>
            <strong>Terms.</strong> A price paid in full at closing is a different offer from one
            paid partly over time. Decide what you will accept first: a handover period, a note from
            the buyer, or neither.
          </li>
        </ul>
        <p>
          <strong>Why an asking price above the numbers stalls a sale.</strong> If your price needs
          more profit than the books show, serious buyers pass without telling you why, and the
          listing sits. A business that sits starts to look like it has a problem, and the price
          drops anyway, from a weaker spot. A price your numbers can defend starts real
          conversations.
        </p>
        <p>
          This is a planning range, not an appraisal. Have a CPA or broker test it before you go to
          market.
        </p>
      </LegalSection>

      <LegalSection title="Selling your business without a broker (by owner)">
        <p>
          You can sell a business without a broker. You cannot skip the work a broker does, so the
          real question is whether you want to do that work yourself.
        </p>
        <p>Here is what lands on you:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Finding and screening buyers.</strong> You decide who is serious and who can
            pay.
          </li>
          <li>
            <strong>Confidentiality.</strong> Have a buyer sign a nondisclosure agreement before you
            share numbers or name the business, so staff and customers do not hear about it
            secondhand.
          </li>
          <li>
            <strong>Pricing.</strong> You set the number alone.
          </li>
          <li>
            <strong>The letter of intent.</strong> You negotiate price, terms and your role after
            closing.
          </li>
          <li>
            <strong>Diligence.</strong> The buyer asks for records while you keep running the
            business.
          </li>
          <li>
            <strong>Your advisors.</strong> You coordinate an attorney and a CPA.
          </li>
        </ul>
        <p>
          <strong>When selling it yourself can work.</strong> You already know the likely buyer: an
          employee, a competitor, a customer or a family member. The business is simple and the
          books are clean.
        </p>
        <p>
          <strong>When a broker usually earns the fee.</strong> You have no buyer in mind, you want
          to reach people you do not know, or you would rather not run a sale process on top of the
          business. A broker also stands between you and the buyer when talks get tense. Ask any
          broker to spell out in writing how they are paid and what the fee covers, then weigh that
          against the work you would otherwise do.
        </p>
      </LegalSection>

      <LegalSection title="Selling to an employee or family member">
        <p>
          A sale inside your circle still has to work as a real sale, with a price, a written
          agreement and a clear way for you to be paid.
        </p>
        <p>Common shapes, in plain words:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>A gradual handover with seller financing.</strong> The buyer pays part at
            closing and the rest to you over time, while you stay involved long enough to pass along
            customers and know-how.
          </li>
          <li>
            <strong>A bank or SBA-backed loan to the buyer.</strong> A lender funds much of the
            price and will want proof that the business earns enough to cover the payments and that
            the buyer can run it.
          </li>
          <li>
            <strong>An employee ownership plan (ESOP).</strong> A trust buys the company on behalf
            of the employees. It usually suits larger companies with steady earnings and needs
            specialist advisors.
          </li>
        </ul>
        <p>
          <strong>What has to be true first:</strong>
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            The buyer can run it. Doing the work is not the same as running the business: pricing,
            customers, hiring and the books.{" "}
            <Link
              to="/guides/owner-dependence"
              className="font-semibold text-accent hover:underline"
            >
              Owner dependence
            </Link>{" "}
            explains what buyers look for.
          </li>
          <li>
            The numbers support the payments. After a fair salary for whoever runs the company, the
            earnings still have to cover the loan or the note.
          </li>
          <li>
            You have agreed your role in the handover: what you will do, who customers call, when
            you step back, and what happens if a payment is missed.
          </li>
        </ol>
        <p>
          If this sale is meant to pay for your retirement, remember that seller financing ties part
          of your income to how the buyer does.{" "}
          <Link
            to="/guides/exit-strategy-retirement"
            className="font-semibold text-accent hover:underline"
          >
            Exit strategy for retirement
          </Link>{" "}
          covers how to plan around that.
        </p>
      </LegalSection>

      <LegalSection title="Who buys Main Street businesses">
        <p>Four kinds of buyer show up most, and each reads your business a little differently.</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Individual buyers.</strong> Many borrow through an SBA-backed loan. They care
            whether earnings can repay a loan and still leave a living, whether they can learn the
            work, and whether the books will satisfy a lender.
          </li>
          <li>
            <strong>Competitors and nearby operators.</strong> They want customers, crews or
            territory, and they already know the trade, so they can move fast. Because they compete
            with you, get a nondisclosure agreement signed before they see anything specific.
          </li>
          <li>
            <strong>Employees or family.</strong> They know the business, which helps trust and the
            handover. The open question is usually financing, covered in the section above.
          </li>
          <li>
            <strong>Private equity.</strong> It usually looks at larger companies that a management
            team already runs. Most owner-run Main Street businesses sell to individuals or local
            operators, not to private equity firms.
          </li>
        </ul>
        <p>
          Across all four, the same three questions come up. Can the owner's pay be replaced by a
          manager while the business still earns? Will the customers stay through the handover? Do
          the books show what you say they show?
        </p>
        <p>
          A trades company shows the pattern. A buyer of a heating and cooling company wants to know
          the service customers and technicians will stay. For how a business like that gets priced,
          see{" "}
          <Link
            to="/what-is-my-hvac-business-worth"
            className="font-semibold text-accent hover:underline"
          >
            What is my HVAC business worth?
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Taxes when you sell: questions to bring your CPA">
        <p>
          This is not tax advice. Taxes can change what you keep by a lot, so bring these questions
          to your CPA early, before you commit to a buyer.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Is it an asset sale or a sale of the company itself?</strong> Selling the
            business's assets and selling the ownership of the entity are treated differently, and
            buyers and sellers often want opposite things. The right answer depends on how your
            business is set up.
          </li>
          <li>
            <strong>How is the price split?</strong> A price is usually divided across equipment,
            inventory, goodwill and sometimes a non-compete. Different pieces can be taxed
            differently, so the split matters to you.
          </li>
          <li>
            <strong>How will you be paid?</strong> If the buyer pays over time under seller
            financing, an installment arrangement may change when you report the gain. Ask what that
            means for you.
          </li>
          <li>
            <strong>What does your state add?</strong> State rules can change the answer.
          </li>
        </ul>
        <p>
          <strong>The price is not the number you keep.</strong> The after-tax amount can differ a
          lot from the headline price, and two offers with the same price can leave you in different
          places. Talk to a CPA before you sign a letter of intent, because the letter often sets
          the structure that the tax result follows. Bring in an attorney at the same time.
        </p>
      </LegalSection>

      <LegalSection title="Selling a small business checklist: the order of steps">
        <p>
          This is an order, not a calendar. Every sale moves at its own speed, so use the list to
          see what comes next.
        </p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            <strong>Get your number.</strong> Build a planning range from earnings.
          </li>
          <li>
            <strong>Clean three years of books.</strong> Consistent statements, documented
            add-backs, personal spending kept separate.
          </li>
          <li>
            <strong>Cut owner dependence.</strong> Move relationships and know-how off your
            shoulders.
          </li>
          <li>
            <strong>Document the playbook.</strong> Write down how the work gets done.
          </li>
          <li>
            <strong>Pick your path.</strong> A broker, an advisor-led process, selling on your own,
            or an insider buyer.
          </li>
          <li>
            <strong>Prepare the data room.</strong> One organized place for what a buyer will ask to
            see: financials, contracts, leases, licenses and your playbook.
          </li>
          <li>
            <strong>Screen buyers under a nondisclosure agreement.</strong> Share numbers only after
            it is signed.
          </li>
          <li>
            <strong>Negotiate the letter of intent.</strong> Price, terms and your role after
            closing. Have your attorney and CPA read it first.
          </li>
          <li>
            <strong>Get through diligence.</strong> Answer questions, hand over records and keep the
            business running while the buyer checks.
          </li>
          <li>
            <strong>Close and hand over.</strong> Sign, get paid as agreed, and deliver the
            transition you promised.
          </li>
        </ol>
        <p>
          Steps one through four are covered in the sections at the top of this page. For a
          printable version of the full list, use the{" "}
          <a
            href="/guides/exit-readiness#exit-readiness-checklist"
            className="font-semibold text-accent hover:underline"
          >
            exit readiness checklist
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="What Free Preview vs Exit Ready covers">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-2 pr-3 font-semibold text-foreground" />
                <th className="py-2 pr-3 font-semibold text-foreground">Free Preview ($0)</th>
                <th className="py-2 pr-3 font-semibold text-foreground">Essentials ($99/mo)</th>
                <th className="py-2 font-semibold text-foreground">Exit Ready ($249/mo)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/60">
                <td className="py-2 pr-3 font-medium text-foreground">
                  Planning range / seven methods
                </td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2">Yes</td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-2 pr-3 font-medium text-foreground">
                  Health Score + recommendations
                </td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2">Yes</td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-2 pr-3 font-medium text-foreground">What-if scenarios</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2 pr-3">Yes</td>
                <td className="py-2">Yes</td>
              </tr>
              <tr className="border-b border-border/60">
                <td className="py-2 pr-3 font-medium text-foreground">QuickBooks / Xero</td>
                <td className="py-2 pr-3">—</td>
                <td className="py-2 pr-3">Adds</td>
                <td className="py-2">Adds</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-foreground">
                  Buyer teaser, data room, advisor review
                </td>
                <td className="py-2 pr-3">—</td>
                <td className="py-2 pr-3">—</td>
                <td className="py-2">Aimed at go-to-market readiness</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Exact packaging should match live{" "}
          <Link
            to="/pricing"
            search={{ checkout: undefined }}
            className="font-semibold text-accent hover:underline"
          >
            pricing
          </Link>
          . CTA stays Free Preview first; Exit Ready is the “ready to package for buyers” step
          later.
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
            to="/guides/exit-strategy-retirement"
            className="font-semibold text-accent hover:underline"
          >
            Exit strategy for retirement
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
        </div>
      </div>
    </PublicPageShell>
  );
}
