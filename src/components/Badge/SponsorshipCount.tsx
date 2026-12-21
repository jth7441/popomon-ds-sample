import { cn } from '../../lib/cn';

export interface SponsorshipCountProps {
  /** 횟수 */
  count: number;
  /** 노쇼 이력(빨간색) */
  noShow?: boolean;
  className?: string;
}

/** 후원(협찬) 이력 횟수 표시. Figma `SponsorshipHistory`(2077:3847) */
export function SponsorshipCount({ count, noShow, className }: SponsorshipCountProps) {
  return (
    <span
      className={cn(
        'inline-flex h-[30px] items-center justify-center rounded-full px-4 py-1 font-sans text-web-t2',
        noShow ? 'bg-[#ffe7e7] text-[#ec7171]' : 'bg-purple-50 text-purple-600',
        className,
      )}
    >
      {count}회
    </span>
  );
}
