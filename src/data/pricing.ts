export type BillingCycle = 'monthly' | 'yearly';

export type PlanId = 'starter' | 'pro' | 'enterprise';

export interface PricingPlan {
  id: PlanId;
  indexLabel: string;
  name: string;
  summary: string;
  monthlyPrice: number;
  yearlyMonthlyEquivalent: number;
  includedSeats: number;
  extraSeatMonthly: number;
  ribbonLabel?: string;
  ctaLabel: string;
  surface: 'cream' | 'teal';
  buttonVariant: 'teal' | 'amber';
  deliverables: string[];
  footnote: string;
}

export interface ComparisonCategory {
  category: string;
  rows: {
    label: string;
    starter: string;
    pro: string;
    enterprise: string;
  }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClientQuote {
  quote: string;
  metric: string;
  author: string;
  role: string;
  company: string;
}

export const YEARLY_DISCOUNT_PERCENT = 20;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    indexLabel: '01',
    name: 'Starter',
    summary:
      'Foundational token governance and shared release checks for focused product squads.',
    monthlyPrice: 29,
    yearlyMonthlyEquivalent: 23,
    includedSeats: 3,
    extraSeatMonthly: 9,
    ctaLabel: 'Select Starter',
    surface: 'cream',
    buttonVariant: 'teal',
    deliverables: [
      'Up to 3 editor seats included',
      '2 published design token libraries',
      'Automated contrast and spacing audits',
      'GitHub and Figma bidirectional sync',
      '14-day version rollback history',
    ],
    footnote: 'Billed per workspace. Add seats anytime.',
  },
  {
    id: 'pro',
    indexLabel: '02',
    name: 'Pro',
    summary:
      'Full design-to-engineering release discipline with multi-brand branching and approval gates.',
    monthlyPrice: 79,
    yearlyMonthlyEquivalent: 63,
    includedSeats: 8,
    extraSeatMonthly: 12,
    ribbonLabel: 'Most Popular',
    ctaLabel: 'Choose Pro',
    surface: 'teal',
    buttonVariant: 'amber',
    deliverables: [
      'Up to 8 editor seats included',
      'Unlimited token libraries and themes',
      'Branch-based visual diff reviews',
      'CI/CD release webhooks and SDK packs',
      '180-day immutable audit timeline',
      'Priority studio support within 4 hours',
    ],
    footnote: 'Ideal for scaling design systems across squads.',
  },
  {
    id: 'enterprise',
    indexLabel: '03',
    name: 'Enterprise',
    summary:
      'Dedicated governance architecture, federated brand permissions, and contractual SLAs.',
    monthlyPrice: 199,
    yearlyMonthlyEquivalent: 159,
    includedSeats: 25,
    extraSeatMonthly: 15,
    ribbonLabel: 'Best Value',
    ctaLabel: 'Select Enterprise',
    surface: 'cream',
    buttonVariant: 'amber',
    deliverables: [
      '25 editor seats included ($15 per extra)',
      'SAML SSO, SCIM, and granular role policy',
      'Multi-region private artifact hosting',
      'Custom governance rules and linters',
      'Unlimited audit retention and compliance export',
      'Dedicated solutions architect and 99.95% SLA',
    ],
    footnote: 'Includes quarterly architecture review.',
  },
];

export const COMPARISON_MATRIX: ComparisonCategory[] = [
  {
    category: 'Design System Architecture',
    rows: [
      {
        label: 'Token libraries & brand themes',
        starter: '2 libraries',
        pro: 'Unlimited',
        enterprise: 'Unlimited + Federated',
      },
      {
        label: 'Figma & Git bidirectional sync',
        starter: 'Hourly',
        pro: 'Real-time',
        enterprise: 'Real-time + Custom runners',
      },
      {
        label: 'Visual diff & branch reviews',
        starter: 'Core components',
        pro: 'Full workspace',
        enterprise: 'Cross-repository gates',
      },
    ],
  },
  {
    category: 'Collaboration & Governance',
    rows: [
      {
        label: 'Included editor seats',
        starter: '3 seats',
        pro: '8 seats',
        enterprise: '25 seats',
      },
      {
        label: 'Read-only stakeholder reviewers',
        starter: '15 reviewers',
        pro: 'Unlimited',
        enterprise: 'Unlimited',
      },
      {
        label: 'Release approval workflows',
        starter: 'Single-step',
        pro: 'Multi-stage sign-off',
        enterprise: 'Enforced policy rules',
      },
    ],
  },
  {
    category: 'Security & Continuity',
    rows: [
      {
        label: 'Version rollback & audit log',
        starter: '14 days',
        pro: '180 days',
        enterprise: 'Unlimited retention',
      },
      {
        label: 'Authentication & provisioning',
        starter: 'OAuth 2.0',
        pro: 'OAuth 2.0 + 2FA',
        enterprise: 'SAML SSO + SCIM',
      },
      {
        label: 'Support response commitment',
        starter: 'Next business day',
        pro: '4 business hours',
        enterprise: 'Dedicated architect (1 hr)',
      },
    ],
  },
];

export const CLIENT_PROOF: ClientQuote[] = [
  {
    metric: '42% faster design-to-code handoff across 6 product squads',
    quote:
      'Moving our token releases onto Pro eliminated the two-week drift between Figma variables and production CSS. Every release now ships with an auditable diff.',
    author: 'Hannah Lindqvist',
    role: 'Head of Design Systems',
    company: 'Nordkapp Digital',
  },
  {
    metric: '3.4x lower maintenance overhead per regional storefront',
    quote:
      'Enterprise federated themes let twelve local brand teams share one structural foundation without breaking accessibility contrast ratios.',
    author: 'Marcus Vance',
    role: 'VP of Product Architecture',
    company: 'Alder & Co.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'billing-switch',
    question: 'Can we switch between monthly and yearly billing after starting?',
    answer:
      'Yes. You can move from monthly to yearly billing at any point inside workspace settings and immediately apply the 20% annual reduction on a prorated basis.',
  },
  {
    id: 'seat-definition',
    question: 'Who counts as an editor seat versus a reviewer?',
    answer:
      'Editor seats are reserved for designers and engineers modifying tokens, approving diffs, or publishing releases. Product managers and stakeholders reviewing specs or reading documentation never consume paid seats.',
  },
  {
    id: 'enterprise-value',
    question: 'Why is Enterprise marked Best Value for mid-sized teams?',
    answer:
      'Once a team crosses 14 active editors, the 25 included seats, SAML SSO, and unlimited audit retention on Enterprise cost less per seat than adding standalone seats and compliance add-ons to Pro.',
  },
  {
    id: 'cancellation-data',
    question: 'What happens to our token repositories if we downgrade or cancel?',
    answer:
      'Your design tokens remain synchronized in standard W3C JSON and CSS formats inside your connected Git repositories. We never lock your production assets behind proprietary formats.',
  },
];

export function getUnitMonthlyPrice(plan: PricingPlan, cycle: BillingCycle): number {
  return cycle === 'yearly' ? plan.yearlyMonthlyEquivalent : plan.monthlyPrice;
}

export function calculateConfiguredCost(
  plan: PricingPlan,
  cycle: BillingCycle,
  totalSeats: number
): {
  baseMonthly: number;
  extraSeats: number;
  extraSeatsCostMonthly: number;
  totalMonthly: number;
  totalBilledToday: number;
  annualSavings: number;
} {
  const baseMonthly = getUnitMonthlyPrice(plan, cycle);
  const safeSeats = Math.max(plan.includedSeats, totalSeats);
  const extraSeats = Math.max(0, safeSeats - plan.includedSeats);
  const extraSeatRate =
    cycle === 'yearly'
      ? Math.round(plan.extraSeatMonthly * (1 - YEARLY_DISCOUNT_PERCENT / 100))
      : plan.extraSeatMonthly;
  const extraSeatsCostMonthly = extraSeats * extraSeatRate;
  const totalMonthly = baseMonthly + extraSeatsCostMonthly;
  const totalBilledToday = cycle === 'yearly' ? totalMonthly * 12 : totalMonthly;

  const fullMonthlyEquivalent =
    plan.monthlyPrice + extraSeats * plan.extraSeatMonthly;
  const annualSavings =
    cycle === 'yearly' ? (fullMonthlyEquivalent - totalMonthly) * 12 : 0;

  return {
    baseMonthly,
    extraSeats,
    extraSeatsCostMonthly,
    totalMonthly,
    totalBilledToday,
    annualSavings,
  };
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}
