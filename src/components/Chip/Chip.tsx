import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** default 글자만 · check 앞에 체크 · dropdown 뒤에 화살표 */
  kind?: 'default' | 'check' | 'dropdown';
  /** 선택됨 */
  selected?: boolean;
}

/** 필터·카테고리 선택 칩(높이 40). Figma `Chip`(1:39105)
 * 좌우 여백은 테두리 1px을 포함해 16px입니다. */
export function Chip({ kind = 'default', selected, className, children, ...rest }: ChipProps) {
  const iconColor = selected ? undefined : 'text-icon-secondary';
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        'inline-flex h-10 shrink-0 items-center rounded-full border bg-bg-white px-[15px] font-sans text-b3 whitespace-nowrap',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        selected ? 'border-border-active text-brand' : 'border-border-default text-text-primary hover:border-border-secondary',
        className,
      )}
      {...rest}
    >
      {kind === 'check' && (
        <svg width="18" height="24" viewBox="0 0 18 24" className={iconColor} aria-hidden>
          <path d="M4 13.6L9.9 7.7C10.08 7.52 10.32 7.43 10.6 7.43C10.88 7.43 11.12 7.52 11.3 7.7C11.48 7.88 11.58 8.12 11.58 8.4C11.58 8.68 11.48 8.92 11.3 9.1L4.7 15.7C4.5 15.9 4.27 16 4 16C3.73 16 3.5 15.9 3.3 15.7L0.7 13.1C0.52 12.92 0.43 12.68 0.43 12.4C0.43 12.12 0.52 11.88 0.7 11.7C0.88 11.52 1.12 11.43 1.4 11.43C1.68 11.43 1.92 11.52 2.1 11.7L4 13.6Z" fill="currentColor" />
        </svg>
      )}
      {children}
      {kind === 'dropdown' && (
        <svg width="11" height="24" viewBox="0 0 11 24" className={cn('overflow-visible', iconColor)} aria-hidden>
          <path d="M4 10l3.5 3.5L11 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
