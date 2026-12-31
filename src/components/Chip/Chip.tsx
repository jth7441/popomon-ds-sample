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
        'inline-flex h-10 shrink-0 items-center gap-1 rounded-full border bg-bg-white px-[15px] font-sans text-b3 whitespace-nowrap',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        selected ? 'border-border-active text-brand' : 'border-border-default text-text-primary hover:border-border-secondary',
        className,
      )}
      {...rest}
    >
      {kind === 'check' && (
        <svg width="18" height="24" viewBox="0 0 18 24" className={iconColor} aria-hidden>
          <path d="M1.5 12.3l3.6 3.6 7.4-7.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {children}
      {kind === 'dropdown' && (
        <svg width="11" height="24" viewBox="0 0 11 24" className={iconColor} aria-hidden>
          <path d="M2 10l3.5 3.5L9 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}
