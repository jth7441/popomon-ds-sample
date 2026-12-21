import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';

export type PaymentMethod = 'card' | 'transfer' | 'virtualAccount' | 'naver' | 'kakao' | 'payco';

export interface PaymentMethodButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** 결제 수단 */
  method: PaymentMethod;
  /** 선택됨 (Figma status=Active) */
  selected?: boolean;
}

const TEXT: Partial<Record<PaymentMethod, string>> = { card: '신용카드', transfer: '계좌이체', virtualAccount: '가상계좌' };
const LOGO: Partial<Record<PaymentMethod, { name: string; label: string }>> = {
  naver: { name: 'payment/naver', label: '네이버페이' },
  kakao: { name: 'payment/kakao', label: '카카오페이' },
  payco: { name: 'payment/payco', label: '페이코' },
};

/** 결제 수단 선택 버튼. Figma `Payment`(19781:166). 상태: 기본 · 선택(Active) · 비활성(disabled) */
export function PaymentMethodButton({ method, selected, disabled, className, ...rest }: PaymentMethodButtonProps) {
  const logo = LOGO[method];
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      className={cn(
        'inline-flex h-11 w-[150px] items-center justify-center gap-2 overflow-hidden rounded-s border font-sans text-web-b2',
        disabled
          ? 'cursor-not-allowed border-border-default bg-gray-200 text-text-tertiary'
          : selected
            ? 'border-2 border-primary bg-bg-white text-text-secondary'
            : 'border-border-default bg-bg-white text-text-secondary hover:border-border-secondary',
        !logo && 'px-3',
        className,
      )}
      {...rest}
    >
      {logo ? <Graphic name={disabled ? `${logo.name}-disabled` : logo.name} label={logo.label} /> : TEXT[method]}
    </button>
  );
}
