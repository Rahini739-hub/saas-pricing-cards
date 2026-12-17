import { COMPARISON_MATRIX, type PlanId } from '../data/pricing';
import { LiquidMetalButton } from './LiquidMetalButton';

interface ComparisonTableProps {
  onSelectPlan: (planId: PlanId) => void;
}

export function ComparisonTable({ onSelectPlan }: ComparisonTableProps) {
  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="mx-auto max-w-[1200px] px-6 lg:px-10 py-20 lg:py-24 border-t border-[#123C3A]/15"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
        <div className="lg:col-span-7">
          <p className="text-[13px] font-semibold tracking-[0.04em] text-[#123C3A]/65">
            Specification Matrix
          </p>
          <h2
            id="comparison-heading"
            className="mt-2 font-editorial text-[30px] sm:text-[36px] leading-[1.12] font-medium tracking-[-0.02em] text-[#123C3A] [text-wrap:balance]"
          >
            Every architectural detail, compared side by side.
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-[15px] leading-[1.6] text-[#123C3A]/75">
            All three workspaces run on the same deterministic token engine. Upgrade
            only when your governance rules, seat count, or security policies expand.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-[#123C3A]">
              <th
                scope="col"
                className="py-5 pr-6 text-sm font-semibold text-[#123C3A]/70 w-[34%] align-bottom"
              >
                Capability
              </th>
              <th scope="col" className="py-5 px-5 text-sm font-semibold text-[#123C3A] w-[22%]">
                <div className="flex flex-col items-start gap-2.5">
                  <span className="font-editorial text-lg font-medium">Starter</span>
                  <LiquidMetalButton
                    variant="cream"
                    size="xs"
                    floatMode="subtle"
                    floatDuration="5.5s"
                    floatDelay="-0.4s"
                    onClick={() => onSelectPlan('starter')}
                  >
                    Select Starter
                  </LiquidMetalButton>
                </div>
              </th>
              <th
                scope="col"
                className="py-5 px-5 text-sm font-semibold bg-[#123C3A] text-[#F3EBDD] rounded-t-md w-[22%]"
              >
                <div className="flex flex-col items-start gap-2.5">
                  <div className="flex items-center justify-between w-full gap-2">
                    <span className="font-editorial text-lg font-medium">Pro</span>
                    <span className="text-[11px] font-semibold tracking-[0.04em] text-[#E58A35]">
                      Popular
                    </span>
                  </div>
                  <LiquidMetalButton
                    variant="amber"
                    size="xs"
                    floatMode="subtle"
                    floatDuration="4.7s"
                    floatDelay="-1.8s"
                    onClick={() => onSelectPlan('pro')}
                  >
                    Choose Pro
                  </LiquidMetalButton>
                </div>
              </th>
              <th
                scope="col"
                className="py-5 pl-5 pr-2 text-sm font-semibold text-[#123C3A] w-[22%]"
              >
                <div className="flex flex-col items-start gap-2.5">
                  <div className="flex items-center justify-between w-full gap-2">
                    <span className="font-editorial text-lg font-medium">
                      Enterprise
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.04em] text-[#123C3A]/65">
                      Best Value
                    </span>
                  </div>
                  <LiquidMetalButton
                    variant="teal"
                    size="xs"
                    floatMode="subtle"
                    floatDuration="6.0s"
                    floatDelay="-3.1s"
                    onClick={() => onSelectPlan('enterprise')}
                  >
                    Select Enterprise
                  </LiquidMetalButton>
                </div>
              </th>
            </tr>
          </thead>

          {COMPARISON_MATRIX.map((group) => (
            <tbody key={group.category} className="divide-y divide-[#123C3A]/12">
              <tr>
                <th
                  colSpan={4}
                  scope="colgroup"
                  className="pt-8 pb-3 text-xs font-semibold tracking-[0.06em] uppercase text-[#123C3A]/60"
                >
                  {group.category}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr
                  key={row.label}
                  className="transition-colors hover:bg-[#123C3A]/[0.03]"
                >
                  <th
                    scope="row"
                    className="py-4 pr-6 text-[14.5px] font-medium text-[#123C3A]"
                  >
                    {row.label}
                  </th>
                  <td className="py-4 px-5 text-[14px] text-[#123C3A]/78 tabular-nums">
                    {row.starter}
                  </td>
                  <td className="py-4 px-5 text-[14px] font-medium bg-[#123C3A] text-[#F3EBDD] border-b border-[#F3EBDD]/12 tabular-nums">
                    {row.pro}
                  </td>
                  <td className="py-4 pl-5 pr-2 text-[14px] font-medium text-[#123C3A] tabular-nums">
                    {row.enterprise}
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
