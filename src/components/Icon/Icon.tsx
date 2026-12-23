import { useId, type SVGProps } from 'react';
import { hasTextColor } from '../../lib/textColor';
import { iconData, type IconName } from './iconData';

export type { IconName };
export type IconVariant = 'stroke' | 'filled';
export const iconNames = Object.keys(iconData) as IconName[];

type IconSet = Partial<Record<IconVariant, { w: number; h: number; body: string; color: boolean; tint?: string }>>;

/** 이 아이콘에 있는 스타일 목록. 예: `iconVariants('home')` → `['stroke', 'filled']` */
export function iconVariants(name: IconName): IconVariant[] {
  return Object.keys(iconData[name] ?? {}) as IconVariant[];
}

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  /** Figma `Icons/<이름>` 세트 이름(콜론은 `-`) */
  name: IconName;
  /** Figma `style` 옵션. 기본은 stroke. 그 스타일이 없는 아이콘은 있는 쪽을 그립니다. */
  variant?: IconVariant;
  /** 한 변 크기(px). 기본값은 Figma 원본 크기(대부분 24) */
  size?: number;
  /** 접근성 이름. 없으면 장식용으로 숨김 처리 */
  label?: string;
}

/**
 * Figma 아이콘 라이브러리(20767:63)의 아이콘.
 * 아이콘마다 Stroke와 Filled 두 스타일이 있고 `variant`로 고릅니다.
 * 색은 `className="text-primary"`나 `color="#8567fe"`로 바꿉니다. 정하지 않으면 옆 글자색을 따라가고,
 * 찜·포인트처럼 자기 색이 있는 아이콘은 Figma 색으로 나옵니다.
 */
export function Icon({ name, variant = 'stroke', size, label, ...rest }: IconProps) {
  const uid = useId().replace(/:/g, '');
  const set = iconData[name] as IconSet | undefined;
  const d = set?.[variant] ?? set?.[variant === 'stroke' ? 'filled' : 'stroke'];
  if (!d) return null;
  const body = d.tint && (rest.color || rest.style?.color || hasTextColor(rest.className)) ? d.tint : d.body;
  const w = size ?? d.w;
  const h = size ? (size * d.h) / d.w : d.h;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={w}
      height={h}
      viewBox={`0 0 ${d.w} ${d.h}`}
      fill="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      {...rest}
      dangerouslySetInnerHTML={{ __html: body.replace(/__ID__/g, `${uid}-`) }}
    />
  );
}
