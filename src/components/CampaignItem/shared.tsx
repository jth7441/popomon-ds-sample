import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';
import { ChannelBadge, type ChannelBadgeChannel } from '../Badge/ChannelBadge';
import type { Country } from './CountryFlags';
import type { SelectionBadgeType } from './SelectionBadge';

const won = (n: number) => n.toLocaleString('ko-KR');

/** 캠페인 카드 3종(Default·Platinum·Rec)이 같이 쓰는 속성 */
export interface CampaignItemBaseProps {
  /** Figma `platform` 옵션 */
  platform?: 'pc' | 'mobile';
  /** 썸네일 주소 */
  image: string;
  /** 채널 배지(여러 개 가능) */
  channels?: ChannelBadgeChannel[];
  /** 유형 배지 글자(방문형·구매형 등) */
  type?: string;
  title: string;
  /** 설명 앞에 보라색 굵게 붙는 글자(남은 기간 등) */
  highlight?: string;
  /** 제공 내역 */
  description?: string;
  /** 지급 포인트 */
  point?: number;
  /** 모집 현황 앞 글자. 기본 '신청' (예: '선착순') */
  recruitLabel?: string;
  /** 신청 인원 / 모집 인원 */
  applicants?: number;
  capacity?: number;
  /** 실구매가 줄. 값을 넣으면 보입니다(Figma `Price`) */
  price?: { sale: number; original?: number };
  /** 썸네일 원형 뱃지(Figma `SelectionBadge`). 비우면 숨김 */
  selection?: SelectionBadgeType;
  /** 해외 캠페인 국가(Figma `Global`). 비우면 숨김 */
  countries?: Country[];
  href?: string;
  className?: string;
}

/** 채널·유형 배지 줄 */
export function Tags({ channels = [], type, size, gap = 'gap-1' }: { channels?: ChannelBadgeChannel[]; type?: string; size: 'pc' | 'mo'; gap?: string }) {
  if (!channels.length && !type) return null;
  return (
    <span className={cn('flex flex-wrap', gap)}>
      {channels.map((c) => (
        <ChannelBadge key={c} channel={c} size={size} />
      ))}
      {type && (
        <ChannelBadge channel="Default" size={size}>
          {type}
        </ChannelBadge>
      )}
    </span>
  );
}

/** 남은 기간(굵은 보라) + 제공 내역 */
export function Description({ highlight, description, className, highlightClass = 'text-primary' }: { highlight?: string; description?: string; className: string; highlightClass?: string }) {
  if (!highlight && !description) return null;
  return (
    <span className={cn('block truncate', className)}>
      {highlight && <span className={cn('font-bold', highlightClass)}>{highlight}</span>}
      {highlight && description ? ' ' : null}
      {description}
    </span>
  );
}

/** 실구매가 : 20,000원 + 취소선 정가 */
export function PriceRow({ price, size }: { price: { sale: number; original?: number }; size: 'pc' | 'mo' }) {
  return (
    <span className={cn('flex items-center', size === 'pc' ? 'gap-2 text-[14px] leading-5' : 'gap-1 text-[11px] leading-[14px]')}>
      <span className="text-orange-noti">실구매가 : {won(price.sale)}원</span>
      {price.original !== undefined && (
        <span className={cn('text-text-tertiary line-through', size === 'mo' && 'text-[10px] leading-4')}>{won(price.original)}원</span>
      )}
    </span>
  );
}

const POINT = {
  /** 메인 PC·커넥트관 PC: 아이콘 20, 12px */
  l: { box: 'h-6 rounded-s px-1', icon: 20, text: 'text-[12px] leading-4 font-normal' },
  /** 메인 MO: 아이콘 16, 10px */
  m: { box: 'h-5 rounded-s px-1', icon: 16, text: 'text-[10px] leading-4 font-semibold' },
  /** 커넥트관 MO·추천: 아이콘 12, 10px */
  s: { box: 'h-[17px] rounded-2xs px-1.5', icon: 12, text: 'text-[10px] leading-[15px] font-semibold' },
  /** 추천 MO: s와 같고 좌우 여백만 4 */
  xs: { box: 'h-[17px] rounded-2xs px-1', icon: 12, text: 'text-[10px] leading-[15px] font-semibold' },
} as const;

/** 보라색 포인트 알약 */
export function PointPill({ point, size, className }: { point: number; size: keyof typeof POINT; className?: string }) {
  const s = POINT[size];
  return (
    <span className={cn('inline-flex shrink-0 items-center bg-purple-600 text-text-white', s.box, s.text, className)}>
      <Icon name="Point" variant="filled" size={s.icon} />
      {won(point)}P
    </span>
  );
}

/** 신청 8,312/5명 (숫자만 굵게) */
export function Recruit({ label = '신청', applicants, capacity, className }: { label?: string; applicants: number; capacity?: number; className: string }) {
  return (
    <span className={cn('shrink-0 whitespace-nowrap', className)}>
      {label} <b className="font-bold">{won(applicants)}</b>
      {capacity !== undefined && `/${won(capacity)}명`}
    </span>
  );
}

/** 이미지 위 장식을 겹칠 때 쓰는 틀 */
export function Thumb({ image, size, radius, children }: { image: string; size: number; radius: string; children?: ReactNode }) {
  return (
    <span className={cn('relative block shrink-0 overflow-hidden bg-black', radius)} style={{ width: size, height: size }}>
      <img src={image} alt="" className="size-full object-cover" />
      {children}
    </span>
  );
}
