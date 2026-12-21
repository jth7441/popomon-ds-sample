import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';
import { Icon } from '../Icon/Icon';

export type FloatingButtonType = 'talk' | 'campaign' | 'top' | 'home' | 'customerCenter' | 'channel' | 'aiRegister';

export interface FloatingButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /**
   * Figma type과 같은 이름: talk(Talk) · campaign(Campaign) · top(Top) · home(Home) · customerCenter(CustomerCenter) · channel(Channel) ·
   * aiRegister AI 간편 등록(Figma FloatingBTN/Variant6)
   */
  kind?: FloatingButtonType;
}

const LABEL: Record<FloatingButtonType, string> = {
  talk: '톡 상담',
  campaign: '캠페인 무료등록',
  top: '맨 위로',
  home: '홈',
  customerCenter: '고객 센터',
  channel: '채널',
  aiRegister: 'AI 간편 등록',
};

/** 화면 오른쪽 아래에 떠 있는 48px 원형 버튼. Figma `FloatingButton`(8940:125417) */
export function FloatingButton({ kind = 'campaign', className, ...rest }: FloatingButtonProps) {
  const base =
    'relative inline-flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full font-sans focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
  const content = () => {
    switch (kind) {
      case 'top':
        return <Icon name="north" className="text-icon-primary" />;
      case 'home':
        return <Icon name="home" className="text-white" />;
      case 'channel':
        return <Graphic name="floating/channel" className="absolute inset-0" />;
      case 'talk':
        return (
          <>
            <Graphic name="floating/talk" className="absolute inset-0" />
            <span className="relative mt-6 text-micro text-[#381e1f]">톡 상담</span>
          </>
        );
      case 'customerCenter':
        return (
          <>
            <Graphic name="floating/support" className="absolute inset-0" />
            <span className="relative mt-[22px] text-micro text-white">고객 센터</span>
          </>
        );
      case 'aiRegister':
        return (
          <>
            <Graphic name="floating/ai-register" className="absolute inset-0" />
            <span className="relative mt-4 text-center text-micro text-white">
              AI
              <br />
              간편 등록
            </span>
          </>
        );
      default:
        return (
          <>
            <Graphic name="floating/campaign" className="absolute inset-0" />
            <span className="relative mt-4 text-center text-micro text-white">
              캠페인
              <br />
              무료등록
            </span>
          </>
        );
    }
  };
  return (
    <button
      type="button"
      aria-label={LABEL[kind]}
      className={cn(
        base,
        kind === 'top' && 'border border-border-default bg-bg-white',
        kind === 'home' && 'bg-purple-700',
        className,
      )}
      {...rest}
    >
      {content()}
    </button>
  );
}
