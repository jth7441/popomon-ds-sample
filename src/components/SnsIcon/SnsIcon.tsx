import { useState, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';
import { Icon } from '../Icon/Icon';

/** 회색(off) 버전이 있는 채널 */
const HAS_OFF = ['Clip', 'Instagram', 'NaverBlog', 'Reels', 'Shorts', 'Threads', 'Tiktok', 'Xiao', 'Youtube'] as const;
export const SNS_CHANNELS = [
  ...HAS_OFF,
  'Coupang', 'Musinsa', 'NaverMate', 'NaverPlace', 'NaverReservation', 'Oliveyoung', 'SmartStore',
] as const;
export type SnsChannel = (typeof SNS_CHANNELS)[number];

const LABEL: Record<SnsChannel, string> = {
  Clip: '네이버 클립', Instagram: '인스타그램', NaverBlog: '네이버 블로그', Reels: '릴스', Shorts: '유튜브 쇼츠', Threads: '스레드',
  Tiktok: '틱톡', Xiao: '샤오홍슈', Youtube: '유튜브', Coupang: '쿠팡', Musinsa: '무신사', NaverMate: '네이버 메이트',
  NaverPlace: '네이버 플레이스', NaverReservation: '네이버 예약', Oliveyoung: '올리브영', SmartStore: '스마트스토어',
};

export interface SnsIconProps {
  channel: SnsChannel;
  /** false면 회색(연결 안 됨). 회색 버전이 없는 채널은 그대로 */
  active?: boolean;
  /** 크기(px), 기본 24 */
  size?: number;
  className?: string;
}

/** SNS·커머스 채널 아이콘. Figma `SNS`(2012:20320) */
export function SnsIcon({ channel, active = true, size = 24, className }: SnsIconProps) {
  const off = !active && (HAS_OFF as readonly string[]).includes(channel);
  return <Graphic name={`sns/${channel}${off ? '-off' : ''}`} width={size} label={LABEL[channel]} className={className} />;
}

export interface WishlistButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  active?: boolean;
  defaultActive?: boolean;
  onChange?: (active: boolean) => void;
}

/** 찜하기(별) 토글. Figma `Wishlist`(5357:57256). 켜짐 yellow-300 · 꺼짐 gray-450 */
export function WishlistButton({ active, defaultActive, onChange, className, ...rest }: WishlistButtonProps) {
  const [own, setOwn] = useState(!!defaultActive);
  const on = active ?? own;
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? '찜 해제' : '찜하기'}
      onClick={() => {
        if (active === undefined) setOwn(!on);
        onChange?.(!on);
      }}
      className={cn('inline-flex rounded-s focus-visible:outline-2 focus-visible:outline-primary', className)}
      {...rest}
    >
      <Graphic name={`wishlist/${on ? 'on' : 'off'}`} />
    </button>
  );
}

/** 터치 영역 44×44 안에 아이콘 24를 넣는 버튼. Figma 'Icons & Touch Area' 규칙 */
export function IconButton({ icon, label, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { icon: Parameters<typeof Icon>[0]['name']; label: string }) {
  return (
    <button type="button" aria-label={label} className={cn('inline-flex size-10 items-center justify-center rounded-m text-icon-primary hover:bg-bg-gray focus-visible:outline-2 focus-visible:outline-primary', className)} {...rest}>
      <Icon name={icon} />
    </button>
  );
}
