import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { BillingToggle } from './components/BillingToggle';
import { ComparisonTable } from './components/ComparisonTable';
import { EditorialFaq } from './components/EditorialFaq';
import { LiquidMetalButton } from './components/LiquidMetalButton';
import { PlanSelectionDrawer } from './components/PlanSelectionDrawer';
import { PricingCard } from './components/PricingCard';
import {
  CLIENT_PROOF,
  PRICING_PLANS,
  type BillingCycle,
  type PlanId,
} from './data/pricing';

export default function App() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('yearly');
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>('pro');
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const handleSelectPlan = (planId: PlanId) => {
    setSelectedPlanId(planId);
    setIsDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F3EBDD] text-[#123C3A] flex flex-col">
      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 bg-[#F3EBDD]/95 backdrop-blur-xs border-b border-[#123C3A]/15">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 h-[72px] flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-editorial text-[24px] font-medium tracking-[-0.025em] text-[#123C3A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#E58A35] focus-visible:outline-offset-4"
          >
            Kestrel
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#123C3A]/78"
          >
            <a
              href="#plans"
              className="hover:text-[#123C3A] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Plans
            </a>
            <a
              href="#customers"
              className="hover:text-[#123C3A] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Customers
            </a>
            <a
              href="#comparison"
              className="hover:text-[#123C3A] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Comparison
            </a>
            <a
              href="#questions"
              className="hover:text-[#123C3A] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Questions
            </a>
          </nav>

          <div className="shrink-0">
            <LiquidMetalButton
              variant="teal"
              size="sm"
              floatMode="subtle"
              floatDuration="5.0s"
              floatDelay="-1.1s"
              causticDelay="-2.1s"
              onClick={() => handleSelectPlan(selectedPlanId)}
            >
              Start Trial
            </LiquidMetalButton>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Asymmetric Editorial Hero & Billing Controls */}
        <section className="mx-auto max-w-[1200px] px-6 lg:px-10 pt-14 pb-12 lg:pt-20 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 border-b border-[#123C3A]/18">
            <div className="lg:col-span-7">
              <p className="text-[13px] font-semibold tracking-[0.04em] text-[#123C3A]/68">
                Workspace Licensing · 2026 Schedule
              </p>
              <h1 className="mt-3 font-editorial text-[clamp(2.5rem,4.4vw,3.85rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[#123C3A] [text-wrap:balance]">
                Measured pricing for teams who ship systems.
              </h1>
              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#123C3A]/78 max-w-[54ch]">
                Every Kestrel tier includes deterministic token compilation, Figma
                synchronization, and clean Git exports. Choose the governance depth
                your release cadence requires.
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-6 flex flex-col items-start lg:items-end justify-end gap-5">
              <div className="w-full lg:w-auto">
                <p className="text-xs font-semibold tracking-[0.05em] uppercase text-[#123C3A]/62 mb-3">
                  Select billing cadence
                </p>
                <BillingToggle value={billingCycle} onChange={setBillingCycle} />
              </div>
            </div>
          </div>
        </section>

        {/* Three-Tier Editorial Pricing Grid */}
        <section
          id="plans"
          aria-label="Pricing plans"
          className="mx-auto max-w-[1200px] px-6 lg:px-10 pb-20 lg:pb-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-6 items-stretch">
            {PRICING_PLANS.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                cycle={billingCycle}
                isSelected={isDrawerOpen && selectedPlanId === plan.id}
                onSelect={handleSelectPlan}
              />
            ))}
          </div>

          {/* Grounded Licensing Footnote Row */}
          <div className="mt-12 pt-8 border-t border-[#123C3A]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-sm text-[#123C3A]/75">
            <p className="tabular-nums">
              All plans include a 14-day full evaluation, unlimited read-only
              documentation viewers, and zero per-build charges.
            </p>
            <div className="shrink-0">
              <LiquidMetalButton
                variant="cream"
                size="sm"
                floatMode="subtle"
                floatDuration="5.7s"
                floatDelay="-2.6s"
                causticDelay="-3.4s"
                onClick={() => handleSelectPlan('enterprise')}
                trailingIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Configure custom seat volume
              </LiquidMetalButton>
            </div>
          </div>
        </section>

        {/* Attributable Customer Proof Section */}
        <section
          id="customers"
          aria-labelledby="proof-heading"
          className="mx-auto max-w-[1200px] px-6 lg:px-10 py-16 lg:py-20 border-t border-[#123C3A]/15"
        >
          <div className="mb-10">
            <p className="text-[13px] font-semibold tracking-[0.04em] text-[#123C3A]/65">
              Measured Outcomes
            </p>
            <h2
              id="proof-heading"
              className="mt-2 font-editorial text-[28px] sm:text-[32px] leading-[1.15] font-medium tracking-[-0.02em] text-[#123C3A]"
            >
              Verified across production design teams.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {CLIENT_PROOF.map((item) => (
              <figure
                key={item.author}
                className="pt-6 border-t border-[#123C3A]/25 flex flex-col justify-between gap-6"
              >
                <div>
                  <p className="font-editorial text-[21px] sm:text-[23px] leading-[1.25] font-medium text-[#123C3A] tabular-nums">
                    {item.metric}
                  </p>
                  <blockquote className="mt-4 text-[15px] leading-[1.65] text-[#123C3A]/78">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="text-[13.5px] font-medium text-[#123C3A]">
                  <span>{item.author}</span>
                  <span className="text-[#123C3A]/55" aria-hidden="true">
                    {' '}
                    ·{' '}
                  </span>
                  <span className="text-[#123C3A]/70">
                    {item.role}, {item.company}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Architectural Specification Comparison */}
        <ComparisonTable onSelectPlan={handleSelectPlan} />

        {/* Billing & Licensing FAQ */}
        <EditorialFaq />

        {/* Closing Deep Teal Callout Band */}
        <section
          aria-label="Workspace onboarding"
          className="bg-[#123C3A] text-[#F3EBDD] border-t border-[#123C3A]"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#E58A35]">
                Ready when your team is
              </p>
              <h2 className="mt-2 font-editorial text-[30px] sm:text-[38px] leading-[1.12] font-medium tracking-[-0.02em] [text-wrap:balance]">
                Standardize tokens and release reviews in one afternoon.
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <LiquidMetalButton
                variant="amber"
                size="lg"
                floatDuration="4.9s"
                floatDelay="-0.7s"
                causticDelay="-1.5s"
                onClick={() => handleSelectPlan('pro')}
                trailingIcon={<ArrowUpRight className="h-4 w-4" />}
              >
                Configure Workspace
              </LiquidMetalButton>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#123C3A] text-[#F3EBDD] border-t border-[#F3EBDD]/15">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#F3EBDD]/72">
          <div className="flex items-center gap-4">
            <span className="font-editorial text-lg font-medium text-[#F3EBDD]">
              Kestrel
            </span>
            <span aria-hidden="true">·</span>
            <span>Design System Governance</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#plans"
              className="hover:text-[#F3EBDD] transition-colors whitespace-nowrap"
            >
              Plans
            </a>
            <a
              href="#comparison"
              className="hover:text-[#F3EBDD] transition-colors whitespace-nowrap"
            >
              Specification
            </a>
            <a
              href="#questions"
              className="hover:text-[#F3EBDD] transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
            <span className="text-[#F3EBDD]/50">© 2026 Kestrel Systems</span>
          </div>
        </div>
      </footer>

      {/* Functional Workspace Configuration & Checkout Drawer */}
      <PlanSelectionDrawer
        isOpen={isDrawerOpen}
        selectedPlanId={selectedPlanId}
        cycle={billingCycle}
        onSelectPlanId={setSelectedPlanId}
        onChangeCycle={setBillingCycle}
        onClose={() => setIsDrawerOpen(false)}
      />
    </div>
  );
}
