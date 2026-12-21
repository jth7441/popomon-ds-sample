import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';

/** iOS 상태 표시줄(목업용, 실제 서비스에는 쓰지 않음). Figma `iOS Status Bar`(1998:10155) */
export function IosStatusBar({ className }: { className?: string }) {
  return <Graphic name="mockup/ios-status-bar" className={className} />;
}

/** iOS 홈 인디케이터(목업용). Figma `iOS/Indicator`(19757:32) */
export function IosHomeIndicator({ className }: { className?: string }) {
  return <Graphic name="mockup/ios-home-indicator" className={className} />;
}

export interface GlassSurfaceProps {
  children?: React.ReactNode;
  className?: string;
}

/**
 * 글래스(반투명) 효과 면. Figma `Glass`(20300:323)
 * 흰색 10% + 배경 흐림 + 바깥 그림자 2개 + 안쪽 하이라이트 2개.
 */
export function GlassSurface({ children, className }: GlassSurfaceProps) {
  return (
    <div
      className={cn(
        'inline-flex min-h-[38px] min-w-[84px] items-center justify-center rounded-s bg-white/10 px-3 font-sans text-web-b2 text-text-white backdrop-blur-md',
        'shadow-[0_4px_10px_rgb(0_0_0/0.25),20px_20px_20px_rgb(0_0_0/0.2),inset_0_-10px_4px_rgb(255_255_255/0.3),inset_-1px_-1px_3px_rgb(0_0_0/0.5)]',
        className,
      )}
    >
      {children}
    </div>
  );
}
