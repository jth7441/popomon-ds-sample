import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';

/** Figma `ProfileBadge`(19773:190) 종류와 문구 */
export const PROFILE_BADGE = {
  Profile: { label: '프로필마스터' },
  Sillks: { label: '실무능력 검증' },
  Professional: { label: '프로페셔널 인증' },
  Noshow: { label: '노쇼 없음' },
  Sponsorship: { label: '협찬 경력 다수' },
  Mate: { label: '네이버 메이트' },
  Faster: { label: '빠른 응답' },
  Naver: { label: '네이버 인플루언서' },
  Matching: { label: '최근 매칭 많음' },
  Rster: { label: '블로그 전문 교육 수료', bg: '#e3f8e6', fg: '#0a4114' },
  HoneyBling: { label: '허니블링 SNS교육 수강', bg: '#fef0f4', fg: '#fc4d76' },
  Jlife_Default: { label: '쫑이 블로그 무료 전문 교육 수료', bg: '#dfedff', fg: '#007aff' },
  Jlife_Expert: { label: '쫑이 블로그 심화 교육 수료', bg: 'linear-gradient(90deg,#0657bc,#012757)', fg: '#ffffff' },
} as const satisfies Record<string, { label: string; bg?: string; fg?: string }>;

export type ProfileBadgeType = keyof typeof PROFILE_BADGE;

export interface ProfileBadgeProps {
  /** 배지 종류. 종류마다 글자와 색이 정해져 있습니다 */
  type: ProfileBadgeType;
  /** 추가 스타일 */
  className?: string;
}

/** 프로필에 붙는 인증·등급 배지(높이 20). 기본은 노란 배경 #fff5bc · 글자 #b58e00 */
export function ProfileBadge({ type, className }: ProfileBadgeProps) {
  const b: { label: string; bg?: string; fg?: string } = PROFILE_BADGE[type];
  const partner = !!b.bg;
  return (
    <span
      style={{ background: b.bg ?? '#fff5bc', color: b.fg ?? '#b58e00' }}
      className={cn(
        'inline-flex h-5 shrink-0 items-center gap-0.5 rounded-full py-0.5 font-sans text-[12px] leading-4 font-semibold whitespace-nowrap',
        partner ? 'px-[7px]' : 'px-1.5',
        className,
      )}
    >
      <Graphic name={`profile-badge/${type}`} />
      {b.label}
    </span>
  );
}
