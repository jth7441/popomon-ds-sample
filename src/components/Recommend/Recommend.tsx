import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';

export type RecommendLevel = 'best' | 'good' | 'normal' | 'none';
const TEXT: Record<RecommendLevel, string> = { best: '매우추천', good: '추천', normal: '보통', none: '비추천' };

export interface RecommendProps {
  /** best 매우추천(링 100%) · good 추천(80%) · normal 보통(50%) · none 비추천(0%) */
  level: RecommendLevel;
  /** 크기. pc 84 · mobile 60 */
  device?: 'pc' | 'mobile';
  /** 추가 스타일 */
  className?: string;
}

/** 추천 등급 원형 표시. Figma `Recommend`(19747:526) */
export function Recommend({ level, device = 'pc', className }: RecommendProps) {
  const pc = device === 'pc';
  return (
    <span role="img" aria-label={`추천 등급: ${TEXT[level]}`} className={cn('relative inline-flex items-center justify-center', pc ? 'size-[84px]' : 'size-[60px]', className)}>
      <Graphic name={`recommend/${level}-${device}`} className="absolute inset-0" />
      <span
        className={cn(
          'relative underline underline-offset-2',
          pc ? 'text-[16px] leading-[22px] font-bold' : 'text-[12px] leading-4 font-semibold',
          level === 'none' ? 'text-text-tertiary' : 'text-purple-600',
        )}
      >
        {TEXT[level]}
      </span>
    </span>
  );
}
