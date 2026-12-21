import { cn } from '../../lib/cn';

export type SelectionBadgeType = 'FirstCome' | 'PremierOnly';

const LABEL: Record<SelectionBadgeType, [string, string]> = {
  FirstCome: ['선착순', '선정'],
  PremierOnly: ['프리미어', '전용'],
};

export interface SelectionBadgeProps {
  /** FirstCome 선착순 선정 · PremierOnly 프리미어 전용 */
  type?: SelectionBadgeType;
  /** l 54(PC 메인·커넥트관) · m 44(모바일·추천) */
  size?: 'l' | 'm';
  className?: string;
}

/** 캠페인 썸네일 오른쪽 아래 원형 뱃지. Figma `SelectionBadge`(21037:4168) */
export function SelectionBadge({ type = 'FirstCome', size = 'm', className }: SelectionBadgeProps) {
  const [a, b] = LABEL[type];
  return (
    <span
      className={cn(
        'inline-flex shrink-0 flex-col items-center justify-center rounded-full border border-primary bg-bg-white text-center font-sans text-primary',
        size === 'l' ? 'size-[54px] text-[12px] leading-4 font-normal' : 'size-[44px] text-[10px] leading-[14px] font-semibold',
        className,
      )}
    >
      <span>{a}</span>
      <span>{b}</span>
    </span>
  );
}
