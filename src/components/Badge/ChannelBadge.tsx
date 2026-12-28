import { cn } from '../../lib/cn';

/**
 * 캠페인 채널 배지 색. Figma `ChannelBadge`(3721:50643)의 브랜드 색입니다.
 * 디자인 토큰(변수)이 없는 색이라 여기에 모아 둡니다.
 */
export const CHANNEL_BADGE = {
  Blog: { label: '블로그', bg: '#dafde3', fg: '#06be34' },
  'Blog+Receipt': { label: '블로그 + 영수증리뷰', bg: '#dafde3', fg: '#06be34' },
  Clip: { label: '클립', bg: '#dafde3', fg: '#06be34' },
  Instagram: { label: '인스타그램', bg: '#ffe0f9', fg: '#c340a6' },
  'Instagram+ReceiptReview': { label: '인스타그램 + 영수증리뷰', bg: '#ffe0f9', fg: '#c340a6' },
  Reels: { label: '릴스', bg: '#ffe0f9', fg: '#c340a6' },
  YouTube: { label: '유튜브', bg: '#ffe2e2', fg: '#f95b5b' },
  Shorts: { label: '쇼츠', bg: '#ffe2e2', fg: '#f95b5b' },
  ReceiptReview: { label: '영수증리뷰', bg: '#e1eaff', fg: '#4047ff' },
  Payback: { label: '페이백', bg: '#e1eaff', fg: '#4047ff' },
  GoogleReview: { label: '구글 리뷰', bg: '#eeedff', fg: '#5246ff' },
  PurchaseReview: { label: '구매채널', bg: '#ffffff', fg: '#2a2a2a', border: true },
  Etc: { label: '기타', bg: '#ffefd8', fg: '#ff7628' },
  Xiaohongshu: { label: '샤오홍슈', bg: '#ffe9ec', fg: '#ff2741' },
  Threads: { label: '스레드', bg: '#e6e6e6', fg: '#0a0a0a' },
  TikTok: { label: '틱톡', bg: '#e8e5e6', fg: '#1a0008' },
  Discount: { label: '등급 패스', bg: '#fff7cc', fg: '#2a2a2a' },
  Urgent: { label: '급구', bg: '#ff5656', fg: '#ffffff', sharp: true },
  Default: { label: '배지명', bg: '#f5f5f5', fg: '#2a2a2a' },
} as const satisfies Record<string, { label: string; bg: string; fg: string; border?: boolean; sharp?: boolean }>;

export type ChannelBadgeChannel = keyof typeof CHANNEL_BADGE;

export interface ChannelBadgeProps {
  /** 채널 종류. 종류마다 글자와 색이 정해져 있습니다 */
  channel: ChannelBadgeChannel;
  /** pc 높이 24·12px · mo 높이 18·10px */
  size?: 'pc' | 'mo';
  /** 글자 바꾸기(Default 배지 등) */
  children?: React.ReactNode;
  /** 추가 스타일 */
  className?: string;
}

/** 캠페인 채널·유형 배지. Figma `ChannelBadge`(3721:50643) */
export function ChannelBadge({ channel, size = 'pc', children, className }: ChannelBadgeProps) {
  const c: { label: string; bg: string; fg: string; border?: boolean; sharp?: boolean } = CHANNEL_BADGE[channel];
  return (
    <span
      style={{ background: c.bg, color: c.fg }}
      className={cn(
        'inline-flex shrink-0 items-center px-1 font-sans whitespace-nowrap',
        size === 'pc' ? 'h-6 text-[12px] leading-4 font-semibold' : 'h-[18px] text-c4',
        size === 'pc' && !c.sharp ? 'rounded-4' : 'rounded-2',
        c.border && 'border border-border-default',
        className,
      )}
    >
      {children ?? c.label}
    </span>
  );
}
