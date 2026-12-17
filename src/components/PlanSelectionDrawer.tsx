import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  calculateConfiguredCost,
  formatUsd,
  PRICING_PLANS,
  type BillingCycle,
  type PlanId,
} from '../data/pricing';
import { LiquidMetalButton } from './LiquidMetalButton';

interface PlanSelectionDrawerProps {
  isOpen: boolean;
  selectedPlanId: PlanId;
  cycle: BillingCycle;
  onSelectPlanId: (id: PlanId) => void;
  onChangeCycle: (cycle: BillingCycle) => void;
  onClose: () => void;
}

export function PlanSelectionDrawer({
  isOpen,
  selectedPlanId,
  cycle,
  onSelectPlanId,
  onChangeCycle,
  onClose,
}: PlanSelectionDrawerProps) {
  const activePlan =
    PRICING_PLANS.find((p) => p.id === selectedPlanId) ?? PRICING_PLANS[1];

  const [seats, setSeats] = useState<number>(activePlan.includedSeats);
  const [workEmail, setWorkEmail] = useState('');
  const [studioName, setStudioName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setSeats(activePlan.includedSeats);
    setSubmittedRef(null);
    setErrorMessage('');
  }, [activePlan.id, activePlan.includedSeats]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const summary = calculateConfiguredCost(activePlan, cycle, seats);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailTrimmed = workEmail.trim();
    const studioTrimmed = studioName.trim();

    if (!studioTrimmed) {
      setErrorMessage('Please enter your team or studio name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setErrorMessage('');
    const confirmationCode = `KST-${activePlan.id.slice(0, 3).toUpperCase()}-${String(
      seats
    ).padStart(2, '0')}`;
    setSubmittedRef(confirmationCode);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#123C3A]/55 transition-opacity"
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[480px] flex-col justify-between overflow-y-auto bg-[#F3EBDD] text-[#123C3A] border-l border-[#123C3A]/20 p-6 sm:p-8 shadow-2xl">
        <div>
          {/* Top Header */}
          <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#123C3A]/15">
            <div>
              <p className="text-xs font-semibold tracking-[0.06em] uppercase text-[#123C3A]/60">
                Workspace Configuration
              </p>
              <h2
                id="drawer-heading"
                className="mt-1 font-editorial text-[28px] leading-[1.15] font-medium text-[#123C3A]"
              >
                {activePlan.name} Plan
              </h2>
            </div>

            <LiquidMetalButton
              variant="cream"
              size="orb"
              floatMode="subtle"
              floatDuration="5.3s"
              aria-label="Close workspace configuration"
              onClick={onClose}
            >
              <X className="h-4 w-4" />
            </LiquidMetalButton>
          </div>

          {/* Plan Selector Switcher */}
          <div className="mt-6">
            <span className="block text-xs font-semibold tracking-[0.04em] text-[#123C3A]/70 mb-2.5">
              Selected Tier
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {PRICING_PLANS.map((plan) => {
                const active = plan.id === activePlan.id;
                return (
                  <LiquidMetalButton
                    key={plan.id}
                    variant={active ? 'teal' : 'cream'}
                    size="xs"
                    fullWidth
                    floatMode="none"
                    onClick={() => onSelectPlanId(plan.id)}
                  >
                    {plan.name}
                  </LiquidMetalButton>
                );
              })}
            </div>
          </div>

          {/* Billing Cadence Switcher */}
          <div className="mt-5">
            <span className="block text-xs font-semibold tracking-[0.04em] text-[#123C3A]/70 mb-2.5">
              Billing Schedule
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {(['monthly', 'yearly'] as const).map((option) => {
                const active = cycle === option;
                return (
                  <LiquidMetalButton
                    key={option}
                    variant={active ? 'teal' : 'cream'}
                    size="sm"
                    fullWidth
                    floatMode="none"
                    onClick={() => onChangeCycle(option)}
                  >
                    {option === 'yearly' ? 'Yearly (Save 20%)' : 'Monthly'}
                  </LiquidMetalButton>
                );
              })}
            </div>
          </div>

          {/* Editor Seats Stepper */}
          <div className="mt-5 flex items-center justify-between gap-4 py-4 border-y border-[#123C3A]/15">
            <div>
              <span className="block text-sm font-semibold text-[#123C3A]">
                Editor seats
              </span>
              <span className="text-xs text-[#123C3A]/65">
                {activePlan.includedSeats} included in base plan
              </span>
            </div>

            <div className="inline-flex items-center gap-3">
              <LiquidMetalButton
                variant="cream"
                size="orb"
                floatMode="none"
                aria-label="Decrease seats"
                disabled={seats <= activePlan.includedSeats}
                onClick={() =>
                  setSeats((s) => Math.max(activePlan.includedSeats, s - 1))
                }
              >
                <Minus className="h-4 w-4" />
              </LiquidMetalButton>

              <span className="w-8 text-center font-editorial text-xl font-semibold tabular-nums">
                {seats}
              </span>

              <LiquidMetalButton
                variant="cream"
                size="orb"
                floatMode="none"
                aria-label="Increase seats"
                onClick={() => setSeats((s) => Math.min(200, s + 1))}
              >
                <Plus className="h-4 w-4" />
              </LiquidMetalButton>
            </div>
          </div>

          {/* Live Ledger Breakdown */}
          <div className="mt-5 rounded-md bg-[#123C3A] text-[#F3EBDD] p-5 space-y-2.5 text-sm tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-[#F3EBDD]/78">
                {activePlan.name} base ({activePlan.includedSeats} seats)
              </span>
              <span className="font-medium">{formatUsd(summary.baseMonthly)}/mo</span>
            </div>

            {summary.extraSeats > 0 ? (
              <div className="flex items-center justify-between">
                <span className="text-[#F3EBDD]/78">
                  {summary.extraSeats} additional{' '}
                  {summary.extraSeats === 1 ? 'seat' : 'seats'}
                </span>
                <span className="font-medium">
                  {formatUsd(summary.extraSeatsCostMonthly)}/mo
                </span>
              </div>
            ) : null}

            {summary.annualSavings > 0 ? (
              <div className="flex items-center justify-between text-[#E58A35]">
                <span>Annual savings</span>
                <span className="font-semibold">
                  −{formatUsd(summary.annualSavings)}/yr
                </span>
              </div>
            ) : null}

            <div className="pt-3 mt-3 border-t border-[#F3EBDD]/20 flex items-baseline justify-between">
              <span className="font-semibold">
                {cycle === 'yearly' ? 'Annual invoice total' : 'Monthly total'}
              </span>
              <span className="font-editorial text-[28px] leading-none font-semibold text-[#F3EBDD]">
                {formatUsd(summary.totalBilledToday)}
              </span>
            </div>
          </div>

          {/* Workspace Provisioning Form or Confirmation */}
          {submittedRef ? (
            <div className="mt-6 rounded-md border border-[#123C3A]/30 bg-[#F3EBDD] p-5">
              <div className="flex items-center gap-2.5 text-[#123C3A] font-semibold">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E58A35] text-[#123C3A]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span>Workspace reservation ready</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#123C3A]/80">
                We prepared your <strong>{activePlan.name}</strong> workspace for{' '}
                <strong>{studioName}</strong> ({seats} seats, {cycle} billing). Check{' '}
                <strong>{workEmail}</strong> for your onboarding link.
              </p>
              <p className="mt-3 text-xs font-semibold tracking-[0.04em] text-[#123C3A]/60 tabular-nums">
                Reference: {submittedRef}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label
                  htmlFor="studio-name"
                  className="block text-xs font-semibold tracking-[0.04em] text-[#123C3A]/80 mb-1.5"
                >
                  Team or studio name
                </label>
                <input
                  id="studio-name"
                  type="text"
                  value={studioName}
                  onChange={(e) => setStudioName(e.target.value)}
                  placeholder="Nordkapp Product Studio"
                  className="w-full rounded-md border border-[#123C3A]/28 bg-[#F3EBDD] px-3.5 py-2.5 text-sm text-[#123C3A] placeholder:text-[#123C3A]/40 focus:border-[#123C3A] focus:outline-2 focus:outline-[#E58A35] focus:outline-offset-0"
                />
              </div>

              <div>
                <label
                  htmlFor="work-email"
                  className="block text-xs font-semibold tracking-[0.04em] text-[#123C3A]/80 mb-1.5"
                >
                  Work email
                </label>
                <input
                  id="work-email"
                  type="email"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="design-ops@company.com"
                  className="w-full rounded-md border border-[#123C3A]/28 bg-[#F3EBDD] px-3.5 py-2.5 text-sm text-[#123C3A] placeholder:text-[#123C3A]/40 focus:border-[#123C3A] focus:outline-2 focus:outline-[#E58A35] focus:outline-offset-0"
                />
              </div>

              {errorMessage ? (
                <p
                  role="alert"
                  className="text-xs font-semibold text-[#123C3A] bg-[#E58A35]/25 px-3 py-2 rounded"
                >
                  {errorMessage}
                </p>
              ) : null}

              <LiquidMetalButton
                type="submit"
                variant="amber"
                size="lg"
                fullWidth
                floatMode="subtle"
                floatDuration="5.2s"
              >
                {activePlan.id === 'enterprise'
                  ? 'Request Enterprise Provisioning'
                  : `Start ${activePlan.name} Workspace`}
              </LiquidMetalButton>
            </form>
          )}
        </div>

        <p className="mt-6 pt-4 border-t border-[#123C3A]/12 text-xs text-[#123C3A]/60">
          14-day full evaluation included. Cancel or adjust seat count anytime.
        </p>
      </div>
    </div>
  );
}
