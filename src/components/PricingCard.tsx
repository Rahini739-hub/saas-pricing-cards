import { ArrowRight, Check } from 'lucide-react';
import {
  formatUsd,
  getUnitMonthlyPrice,
  type BillingCycle,
  type PlanId,
  type PricingPlan,
} from '../data/pricing';
import { LiquidMetalButton } from './LiquidMetalButton';

interface PricingCardProps {
  plan: PricingPlan;
  cycle: BillingCycle;
  isSelected: boolean;
  onSelect: (planId: PlanId) => void;
}

export function PricingCard({
  plan,
  cycle,
  isSelected,
  onSelect,
}: PricingCardProps) {
  const isTealSurface = plan.surface === 'teal';
  const activePrice = getUnitMonthlyPrice(plan, cycle);
  const annualTotal = activePrice * 12;
  const monthlyAnnualSavings = (plan.monthlyPrice - plan.yearlyMonthlyEquivalent) * 12;

  return (
    <article
      aria-label={`${plan.name} plan`}
      className={`relative flex flex-col justify-between rounded-lg transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isTealSurface
          ? 'bg-[#123C3A] text-[#F3EBDD] border border-[#123C3A] lg:-my-4 px-7 py-9 lg:px-8 lg:py-11 shadow-[0_24px_48px_-20px_rgba(18,60,58,0.42)]'
          : 'bg-[#F3EBDD] text-[#123C3A] border border-[#123C3A]/22 px-7 py-8 lg:px-8 lg:py-9'
      } ${
        isSelected
          ? 'ring-2 ring-[#E58A35] ring-offset-2 ring-offset-[#F3EBDD]'
          : ''
      }`}
    >
      {/* Architectural Folded Ribbon Badge for Popular & Best Value */}
      {plan.ribbonLabel ? (
        <div className="absolute -left-[6px] top-6 z-20 editorial-ribbon-fold">
          <span className="editorial-ribbon">{plan.ribbonLabel}</span>
        </div>
      ) : null}

      <div>
        {/* Plan Index & Title */}
        <div className={plan.ribbonLabel ? 'pt-9' : 'pt-1'}>
          <div className="flex items-baseline justify-between gap-4">
            <span
              className={`text-xs font-semibold tracking-[0.06em] tabular-nums ${
                isTealSurface ? 'text-[#E58A35]' : 'text-[#123C3A]/60'
              }`}
            >
              {plan.indexLabel} · {plan.includedSeats} seats included
            </span>
          </div>

          <h3 className="mt-2.5 font-editorial text-[28px] leading-[1.15] font-medium tracking-[-0.02em]">
            {plan.name}
          </h3>

          <p
            className={`mt-3 text-[15px] leading-[1.55] min-h-[48px] ${
              isTealSurface ? 'text-[#F3EBDD]/80' : 'text-[#123C3A]/75'
            }`}
          >
            {plan.summary}
          </p>
        </div>

        {/* Dynamic Tabular Price Display */}
        <div
          className={`mt-7 pb-7 border-b ${
            isTealSurface ? 'border-[#F3EBDD]/18' : 'border-[#123C3A]/15'
          }`}
        >
          <div className="flex items-baseline gap-2.5">
            <span
              key={`${plan.id}-${cycle}`}
              className="animate-price-settle font-editorial text-[48px] leading-none font-semibold tracking-[-0.03em] tabular-nums"
            >
              {formatUsd(activePrice)}
            </span>
            <span
              className={`text-sm font-medium ${
                isTealSurface ? 'text-[#F3EBDD]/75' : 'text-[#123C3A]/65'
              }`}
            >
              / month
            </span>
          </div>

          <div
            className={`mt-2.5 text-[13px] leading-snug tabular-nums ${
              isTealSurface ? 'text-[#F3EBDD]/72' : 'text-[#123C3A]/65'
            }`}
          >
            {cycle === 'yearly' ? (
              <span>
                Billed {formatUsd(annualTotal)} yearly{' '}
                <span
                  className={`font-semibold ${
                    isTealSurface ? 'text-[#E58A35]' : 'text-[#123C3A]'
                  }`}
                >
                  · Save {formatUsd(monthlyAnnualSavings)}/yr
                </span>
              </span>
            ) : (
              <span>
                Monthly billing · {formatUsd(plan.yearlyMonthlyEquivalent)}/mo if
                billed yearly
              </span>
            )}
          </div>
        </div>

        {/* Included Deliverables */}
        <ul className="mt-7 space-y-3.5" aria-label={`${plan.name} deliverables`}>
          {plan.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[14.5px] leading-[1.45]">
              <span
                className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center ${
                  isTealSurface ? 'text-[#E58A35]' : 'text-[#123C3A]'
                }`}
                aria-hidden="true"
              >
                <Check className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <span
                className={
                  isTealSurface ? 'text-[#F3EBDD]/92' : 'text-[#123C3A]/88'
                }
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tactile Liquid Metal Action Area */}
      <div className="mt-9 pt-2">
        <LiquidMetalButton
          variant={plan.buttonVariant}
          size="lg"
          fullWidth
          floatDuration={
            plan.id === 'starter'
              ? '5.4s'
              : plan.id === 'pro'
              ? '4.6s'
              : '5.9s'
          }
          floatDelay={
            plan.id === 'starter'
              ? '-0.5s'
              : plan.id === 'pro'
              ? '-1.9s'
              : '-3.2s'
          }
          causticDelay={
            plan.id === 'starter'
              ? '-0.8s'
              : plan.id === 'pro'
              ? '-2.7s'
              : '-4.4s'
          }
          onClick={() => onSelect(plan.id)}
          trailingIcon={<ArrowRight className="h-4 w-4" />}
        >
          {isSelected ? `${plan.name} Selected` : plan.ctaLabel}
        </LiquidMetalButton>

        <p
          className={`mt-3 text-center text-[12.5px] ${
            isTealSurface ? 'text-[#F3EBDD]/65' : 'text-[#123C3A]/58'
          }`}
        >
          {plan.footnote}
        </p>
      </div>
    </article>
  );
}
