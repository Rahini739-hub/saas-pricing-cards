import type { CSSProperties } from 'react';
import { YEARLY_DISCOUNT_PERCENT, type BillingCycle } from '../data/pricing';
import { useLiquidMetal } from '../hooks/useLiquidMetal';

interface BillingToggleProps {
  value: BillingCycle;
  onChange: (next: BillingCycle) => void;
}

export function BillingToggle({ value, onChange }: BillingToggleProps) {
  const isYearly = value === 'yearly';
  const { elementRef, pointerHandlers } = useLiquidMetal<HTMLDivElement>({
    maxTilt: 4.5,
  });

  const floatStyle = {
    '--lm-float-duration': '6.1s',
    '--lm-float-delay': '-2.2s',
  } as CSSProperties;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="lm-float-stage-subtle" style={floatStyle}>
        <div className="lm-lift-stage">
          <div
            ref={elementRef}
            {...pointerHandlers}
            role="radiogroup"
            aria-label="Billing cadence"
            className="lm-toggle-housing"
          >
            <div className="lm-toggle-well">
              <span
                aria-hidden="true"
                className={`lm-toggle-thumb ${
                  isYearly ? 'translate-x-full' : 'translate-x-0'
                }`}
              />

              <button
                type="button"
                role="radio"
                aria-checked={!isYearly}
                onClick={() => onChange('monthly')}
                className={`relative z-10 px-6 py-2.5 min-h-[42px] rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#E58A35] focus-visible:outline-offset-2 ${
                  !isYearly
                    ? 'text-[#F3EBDD]'
                    : 'text-[#123C3A]/78 hover:text-[#123C3A]'
                }`}
              >
                Monthly
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={isYearly}
                onClick={() => onChange('yearly')}
                className={`relative z-10 px-6 py-2.5 min-h-[42px] rounded-full text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-[#E58A35] focus-visible:outline-offset-2 ${
                  isYearly
                    ? 'text-[#F3EBDD]'
                    : 'text-[#123C3A]/78 hover:text-[#123C3A]'
                }`}
              >
                Yearly
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#123C3A]">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
            isYearly
              ? 'bg-[#E58A35] shadow-[inset_0_1px_1px_rgba(243,235,221,0.8)]'
              : 'bg-[#123C3A]/25'
          }`}
          aria-hidden="true"
        />
        <span>
          {isYearly
            ? `${YEARLY_DISCOUNT_PERCENT}% annual savings applied`
            : `Save ${YEARLY_DISCOUNT_PERCENT}% with yearly billing`}
        </span>
      </div>
    </div>
  );
}
