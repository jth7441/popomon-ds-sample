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
  children?: ReactNode;
}

const sizeCls: Record<ButtonSize, string> = {
  L: 'h-12 px-4 py-3 gap-1 text-web-b2',
  M: 'h-10 px-4 py-2.5 gap-1 text-web-b3',
  S: 'h-8 px-3.5 py-1.5 gap-0.5 text-web-b3',
  XS: 'h-6 px-2 py-1 gap-0.5 text-web-c1',
};
const iconSize: Record<ButtonSize, number> = { L: 24, M: 20, S: 16, XS: 16 };

const toneCls: Record<ButtonVariant, Record<ButtonStyle, string>> = {
  primary: {
    solid:
      'bg-primary text-text-white active:bg-primary-pressed active:shadow-[inset_0_0_0_999px_rgb(0_0_0/0.04)] disabled:bg-primary-disabled',
    line: 'border border-primary text-primary active:bg-purple-50 disabled:border-primary-disabled disabled:text-primary-disabled disabled:bg-transparent',
  },
  secondary: {
    solid:
      'bg-bg-gray border border-border-default text-text-secondary active:border-transparent active:shadow-[inset_0_0_0_999px_rgb(0_0_0/0.04)] disabled:text-text-tertiary disabled:shadow-none',
    line: 'border border-border-default text-text-secondary active:bg-bg-gray disabled:text-text-tertiary disabled:bg-transparent',
  },
};

/**
 * 버튼. Figma `ButtonPrimary`(1:37185) · `ButtonSecondary`(1:37369)를 하나로 합친 컴포넌트입니다.
 * Pressed 상태는 `:active`로, Disabled 상태는 `disabled`로 표현합니다.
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
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-s font-sans transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'disabled:cursor-not-allowed',
        sizeCls[size],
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
