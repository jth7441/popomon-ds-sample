import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from '../Icon/Icon';

export type ButtonVariant = 'primary' | 'secondary';
export type ButtonStyle = 'solid' | 'line';
export type ButtonSize = 'L' | 'M' | 'S' | 'XS';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼 위계(primary · secondary). Figma ButtonPrimary / ButtonSecondary */
  variant?: ButtonVariant;
  /** Solid / Line 스타일 */
  buttonStyle?: ButtonStyle;
  /** 높이 L 48 · M 40 · S 32 · XS 24 */
  size?: ButtonSize;
  /** 왼쪽 아이콘 (Figma left-icon) */
  leftIcon?: IconName;
  /** 오른쪽 아이콘 (Figma right-icon) */
  rightIcon?: IconName;
  /** 부모 너비에 맞춤 (Full Width) */
  fullWidth?: boolean;
  /** 버튼 글자 */
  children?: ReactNode;
}

const sizeCls: Record<ButtonSize, string> = {
  L: 'h-12 py-3 text-b2',
  M: 'h-10 py-2.5 gap-0.5 text-b3',
  S: 'h-8 py-1.5 gap-0.5 text-b3',
  XS: 'h-6 py-1 gap-0.5 text-c1',
};
/**
 * 좌우 여백 [글자만, 아이콘 포함]. Figma처럼 M·S는 아이콘이 있으면 2px 줄어듭니다.
 * Figma 버튼의 테두리는 폭에 포함되지 않으므로(Excluded), 테두리가 있으면 1px을 뺍니다.
 */
const padCls: Record<'plain' | 'border', Record<ButtonSize, [string, string]>> = {
  plain: { L: ['px-4', 'px-4'], M: ['px-4', 'px-3.5'], S: ['px-3.5', 'px-3'], XS: ['px-2', 'px-2'] },
  border: { L: ['px-[15px]', 'px-[15px]'], M: ['px-[15px]', 'px-[13px]'], S: ['px-[13px]', 'px-[11px]'], XS: ['px-[7px]', 'px-[7px]'] },
};
const iconSize: Record<ButtonSize, number> = { L: 24, M: 20, S: 16, XS: 16 };

const toneCls: Record<ButtonVariant, Record<ButtonStyle, string>> = {
  primary: {
    solid:
      'bg-brand text-text-white disabled:bg-brand-disabled',
    line: 'border border-brand bg-bg-white text-brand disabled:border-brand-disabled disabled:text-brand-disabled disabled:bg-transparent',
  },
  secondary: {
    solid:
      'bg-bg-gray border border-border-default text-text-secondary active:border-transparent disabled:text-text-tertiary',
    line: 'border border-border-default bg-bg-white text-text-secondary disabled:text-text-tertiary disabled:bg-transparent',
  },
};

/**
 * 버튼. Figma `ButtonPrimary`(1:37185) · `ButtonSecondary`(1:37369)를 하나로 합친 컴포넌트입니다.
 * Hover는 평소 색에 검정 4%, Pressed(`:active`)는 검정 8%를 덮고, Disabled 상태는 `disabled`로 표현합니다.
 */
export function Button({
  variant = 'primary',
  buttonStyle = 'solid',
  size = 'L',
  leftIcon,
  rightIcon,
  fullWidth,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const edge = variant === 'primary' && buttonStyle === 'solid' ? 'plain' : 'border';
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-4 font-sans transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        'hover:state-hover active:state-pressed disabled:cursor-not-allowed disabled:bg-none',
        sizeCls[size],
        padCls[edge][size][leftIcon || rightIcon ? 1 : 0],
        toneCls[variant][buttonStyle],
        fullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {leftIcon && <Icon name={leftIcon} size={iconSize[size]} />}
      {children}
      {rightIcon && <Icon name={rightIcon} size={iconSize[size]} />}
    </button>
  );
}
