import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import { useLiquidMetal } from '../hooks/useLiquidMetal';

export type LiquidMetalVariant = 'amber' | 'teal' | 'cream';
export type LiquidMetalSize = 'xs' | 'sm' | 'md' | 'lg' | 'orb';

interface LiquidMetalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LiquidMetalVariant;
  size?: LiquidMetalSize;
  fullWidth?: boolean;
  floatMode?: 'gentle' | 'subtle' | 'none';
  floatDuration?: string;
  floatDelay?: string;
  causticDelay?: string;
  children: ReactNode;
  trailingIcon?: ReactNode;
}

const SIZE_CLASSES: Record<LiquidMetalSize, string> = {
  xs: 'px-4 py-1.5 text-[12.5px] min-h-[36px]',
  sm: 'px-5 py-2 text-[13.5px] min-h-[40px]',
  md: 'px-6 py-3 text-sm min-h-[44px]',
  lg: 'px-7 py-3.5 text-[15px] min-h-[50px]',
  orb: 'h-[38px] w-[38px] p-0',
};

const VARIANT_CLASSES: Record<LiquidMetalVariant, string> = {
  amber: 'liquid-metal-amber',
  teal: 'liquid-metal-teal',
  cream: 'liquid-metal-cream',
};

export function LiquidMetalButton({
  variant = 'amber',
  size = 'md',
  fullWidth = false,
  floatMode = 'gentle',
  floatDuration = '5.2s',
  floatDelay = '0s',
  causticDelay = '-1.2s',
  children,
  trailingIcon,
  className = '',
  style,
  type = 'button',
  disabled,
  ...props
}: LiquidMetalButtonProps) {
  const { elementRef, pointerHandlers } = useLiquidMetal<HTMLButtonElement>({
    maxTilt: size === 'orb' ? 10 : 7.5,
  });

  const floatClass =
    floatMode === 'none' || disabled
      ? 'relative inline-flex'
      : floatMode === 'subtle'
      ? 'lm-float-stage-subtle'
      : 'lm-float-stage';

  const wrapperStyle: CSSProperties = {
    '--lm-float-duration': floatDuration,
    '--lm-float-delay': floatDelay,
  } as CSSProperties;

  const buttonStyle: CSSProperties = {
    '--lm-caustic-delay': causticDelay,
    ...style,
  } as CSSProperties;

  return (
    <span
      className={`${floatClass} ${fullWidth ? 'w-full' : ''}`}
      style={wrapperStyle}
    >
      <span className={`lm-lift-stage ${fullWidth ? 'w-full' : ''}`}>
        <button
          ref={elementRef}
          type={type}
          disabled={disabled}
          {...(disabled ? {} : pointerHandlers)}
          {...props}
          style={buttonStyle}
          className={`liquid-metal-shell ${VARIANT_CLASSES[variant]} ${
            fullWidth ? 'w-full' : ''
          } ${
            disabled ? 'opacity-45 cursor-not-allowed' : ''
          } ${className}`}
        >
          <span
            className={`liquid-metal-surface ${SIZE_CLASSES[size]} font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0`}
          >
            <span className="liquid-metal-grain" aria-hidden="true" />
            <span className="liquid-metal-dome" aria-hidden="true" />
            {!disabled ? (
              <span className="liquid-metal-caustic" aria-hidden="true" />
            ) : null}
            <span className="liquid-metal-specular" aria-hidden="true" />

            <span className="relative z-10 inline-flex items-center justify-center gap-2">
              <span>{children}</span>
              {trailingIcon ? (
                <span className="inline-flex items-center shrink-0" aria-hidden="true">
                  {trailingIcon}
                </span>
              ) : null}
            </span>
          </span>
        </button>
      </span>
    </span>
  );
}
