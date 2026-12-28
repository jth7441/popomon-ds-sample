import { useState, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { hasTextColor } from '../../lib/textColor';
import { Graphic } from '../../lib/Graphic';
import { Icon, type IconName, type IconVariant } from '../Icon/Icon';

/** Figma `SNS` 세트에 놓인 순서 */
export const SNS_CHANNELS = [
  'Instagram', 'NaverBlog', 'Youtube', 'Clip', 'Reels', 'Threads', 'Shorts', 'Xiao', 'Tiktok', 'NaverMate',
  'SmartStore', 'Musinsa', 'Coupang', 'Oliveyoung', 'NaverPlace', 'NaverReservation',
] as const;
export type SnsChannel = (typeof SNS_CHANNELS)[number];

const LABEL: Record<SnsChannel, string> = {
  Clip: '네이버 클립', Instagram: '인스타그램', NaverBlog: '네이버 블로그', Reels: '릴스', Shorts: '유튜브 쇼츠', Threads: '스레드',
  Tiktok: '틱톡', Xiao: '샤오홍슈', Youtube: '유튜브', Coupang: '쿠팡', Musinsa: '무신사', NaverMate: '네이버 메이트',
  NaverPlace: '네이버 플레이스', NaverReservation: '네이버 예약', Oliveyoung: '올리브영', SmartStore: '스마트스토어',
};

export interface SnsIconProps {
  /** 채널 종류 */
  channel: SnsChannel;
  /** false면 회색(연결 안 됨) */
  active?: boolean;
  /** 크기(px), 기본 24 */
  size?: number;
  /** 추가 스타일 */
  className?: string;
}

/** SNS·커머스 채널 아이콘. Figma `SNS`(2012:20320) */
export function SnsIcon({ channel, active = true, size = 24, className }: SnsIconProps) {
  return <Graphic name={`sns/${channel}${active ? '' : '-off'}`} width={size} label={LABEL[channel]} className={className} />;
}

export interface WishlistButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  /** 찜 상태를 코드에서 직접 정할 때 */
  active?: boolean;
  /** 켜면 처음부터 찜한 상태로 보입니다 */
  defaultActive?: boolean;
  /** 찜을 켜거나 껐을 때 실행할 동작 */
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
      className={cn('inline-flex rounded-4 focus-visible:outline-2 focus-visible:outline-brand', className)}
      {...rest}
    >
      <Graphic name={`wishlist/${on ? 'on' : 'off'}`} />
    </button>
  );
}

/** 터치 영역 크기별 아이콘 크기. Figma `Icons – Touch Area`(20526:1342) */
export const TOUCH_AREA_ICON = { 32: 16, 40: 20, 44: 24, 48: 24 } as const;
export type TouchAreaSize = keyof typeof TOUCH_AREA_ICON;

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 아이콘 이름 */
  icon: IconName;
  /** 화면에 안 보이는 버튼 이름(접근성) */
  label: string;
  /** 터치 영역 한 변(px): 32, 40, 44, 48. 기본 44 */
  size?: TouchAreaSize;
  /** 아이콘 크기(px). 비워 두면 터치 영역에 맞춰 16, 20, 24, 24 */
  iconSize?: number;
  /** 아이콘 스타일. 기본은 stroke */
  variant?: IconVariant;
}

const TOUCH_AREA_CLASS: Record<TouchAreaSize, string> = { 32: 'size-8', 40: 'size-10', 44: 'size-11', 48: 'size-12' };

/** 아이콘 하나만 있는 버튼. 누르는 범위(터치 영역)가 아이콘보다 큽니다. */
export function IconButton({ icon, label, size = 44, iconSize = TOUCH_AREA_ICON[size], variant, className, ...rest }: IconButtonProps) {
  return (
    <button type="button" aria-label={label} className={cn('inline-flex shrink-0 items-center justify-center rounded-8 text-icon-secondary hover:bg-bg-gray focus-visible:outline-2 focus-visible:outline-brand', TOUCH_AREA_CLASS[size], className)} {...rest}>
      <Icon name={icon} variant={variant} size={iconSize} className={hasTextColor(className) ? 'text-current' : undefined} />
    </button>
  );
}
