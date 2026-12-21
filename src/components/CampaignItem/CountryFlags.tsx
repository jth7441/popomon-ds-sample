import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';

export type Country = 'Korea' | 'US' | 'China' | 'Japan' | 'Taiwan';
export const countryNames: Country[] = ['Korea', 'US', 'China', 'Japan', 'Taiwan'];

const LABEL: Record<Country, string> = { Korea: '한국', US: '미국', China: '중국', Japan: '일본', Taiwan: '대만' };
/** 국기 한 개 크기(px) */
const FLAG = { l: 20, m: 18, s: 16, xs: 14 } as const;

export interface CountryFlagsProps {
  /** 표시할 나라. 순서대로 겹쳐 그립니다. */
  countries: Country[];
  /** l 20(PC 메인·커넥트관) · m 18(모바일 메인) · s 16(PC 추천) · xs 14(모바일 추천·커넥트관) */
  size?: keyof typeof FLAG;
  className?: string;
}

/** 해외 캠페인 국가 표시. Figma `CountryFlags`(21037:4609). 국기 그림: src/assets/graphics/flags */
export function CountryFlags({ countries, size = 'l', className }: CountryFlagsProps) {
  if (!countries.length) return null;
  const px = FLAG[size];
  return (
    <span
      role="img"
      aria-label={`진행 국가: ${countries.map((c) => LABEL[c]).join(', ')}`}
      className={cn('inline-flex shrink-0 items-center rounded-full bg-black/40 p-0.5', className)}
    >
      {countries.map((c, i) => (
        <span key={c} className={cn('inline-flex overflow-hidden rounded-full bg-white', i > 0 && '-ml-1')} style={{ width: px, height: px }}>
          <Graphic name={`flags/${c}`} width={px} height={px} />
        </span>
      ))}
    </span>
  );
}
