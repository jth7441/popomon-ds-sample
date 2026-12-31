import { useEffect, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';
import { Icon } from '../Icon/Icon';

/* ---------- Toast ---------- */
export interface ToastProps {
  /** 안내 글자 */
  message: ReactNode;
  /** 오른쪽 버튼 글자 */
  actionLabel?: string;
  /** button 빨간 작은 버튼 (Figma type=Button) · text 글자+화살표 (Figma type=Button_Text) */
  actionType?: 'button' | 'text';
  /** 오른쪽 버튼을 눌렀을 때 실행할 동작 */
  onAction?: () => void;
  /** 추가 스타일 */
  className?: string;
}

/** 잠시 떠오르는 안내 메시지(328, 경고 톤). Figma `Toast`(20625:718) */
export function Toast({ message, actionLabel, actionType = 'button', onAction, className }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'flex min-h-[52px] w-[328px] max-w-full items-center gap-2 overflow-hidden rounded-4 border border-red-warning bg-bg-red-warning p-[15px] font-sans shadow-[0_0_7px_rgb(0_0_0/0.25)]',
        className,
      )}
    >
      <p className="flex-1 text-b3 font-semibold text-text-primary">{message}</p>
      {actionLabel && actionType === 'button' && (
        <button type="button" onClick={onAction} className="rounded-2 bg-red-warning px-1 py-0.5 text-c1 text-text-white">
          {actionLabel}
        </button>
      )}
      {actionLabel && actionType === 'text' && (
        <button type="button" onClick={onAction} className="flex items-center gap-0.5 text-b3 font-semibold text-text-primary">
          {actionLabel}
          <Icon name="arrow-next" size={20} className="text-icon-secondary" />
        </button>
      )}
    </div>
  );
}

/* ---------- Tooltip ---------- */
export interface TooltipProps {
  /** 말풍선 안의 글자 */
  children: ReactNode;
  /** black 검정 말풍선 · white 흰 말풍선(그림자). 글자는 둘 다 14px */
  theme?: 'black' | 'white';
  /** 추가 스타일 */
  className?: string;
}

/** 말풍선. 꼬리는 위쪽 가운데. Figma `Tooltip`(5380:58221) */
export function Tooltip({ children, theme = 'black', className }: TooltipProps) {
  const black = theme === 'black';
  return (
    <div role="tooltip" className={cn('inline-flex flex-col items-center font-sans', !black && 'drop-shadow-[0_2px_6px_rgb(0_0_0/0.23)]', className)}>
      <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden className={cn('-mb-px', black ? 'fill-gray-700' : 'fill-white')}>
        <path d="M5 0l5 6H0z" />
      </svg>
      <div className={cn('rounded-4 py-2.5 text-b3', black ? 'bg-gray-700 px-2.5 text-text-white' : 'bg-bg-white px-3 text-text-secondary')}>
        {children}
      </div>
    </div>
  );
}

/* ---------- Notification ---------- */
export interface NotificationProps {
  /** 위쪽 제목(앱 이름) */
  title?: string;
  /** 오른쪽 위 시간 */
  time?: string;
  /** 알림 내용 */
  message: ReactNode;
  /** dark 어두운 반투명 · white 밝은 반투명 */
  theme?: 'dark' | 'white';
  /** 추가 스타일 */
  className?: string;
}

/** 앱 푸시 알림 미리보기(351×66, 유리 효과). Figma `Notification`(20436:132) */
export function Notification({ title = '포포몬', time = '9:41 AM', message, theme = 'dark', className }: NotificationProps) {
  const dark = theme === 'dark';
  return (
    <div
      className={cn(
        'flex w-[351px] max-w-full items-center gap-2.5 rounded-[22px] px-3.5 py-3 font-sans backdrop-blur-xl',
        dark ? 'bg-[#252525]/60 text-text-white' : 'bg-white/60 text-text-primary ring-1 ring-white/40',
        className,
      )}
    >
      <Graphic name="notification/app-icon" className="overflow-hidden rounded-[9px]" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center justify-between gap-2 text-[15px] leading-[21px]">
          <span className="font-medium">{title}</span>
          <span className={cn('font-light', !dark && 'text-text-secondary')}>{time}</span>
        </div>
        <p className="truncate text-[15px] leading-[17px] font-medium">{message}</p>
      </div>
    </div>
  );
}

/* ---------- Loader ---------- */
export interface LoaderProps {
  /** 52px 기준 크기 */
  size?: number;
  /** 접근성 문구 */
  label?: string;
  /** 한 프레임 시간(ms) */
  speed?: number;
  /** 추가 스타일 */
  className?: string;
}

/** 로딩 애니메이션(8프레임). Figma `Loader`(5775:64143). 움직임 줄이기 설정을 따릅니다. */
export function Loader({ size = 52, label = '불러오는 중', speed = 120, className }: LoaderProps) {
  const [f, setF] = useState(1);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setF((x) => (x % 8) + 1), speed);
    return () => clearInterval(t);
  }, [speed]);
  return (
    <span role="status" aria-label={label} className={cn('inline-flex', className)}>
      <Graphic name={`loader/frame-${f}`} width={size} />
    </span>
  );
}
