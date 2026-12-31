import { useId, useState } from 'react';
import { cn } from '../../lib/cn';
import { Icon } from '../Icon/Icon';

export const BUSINESS_INFO = [
  '대표자: 하인덕',
  '사업자등록번호: 325-36-00382',
  '통신판매업신고번호: 2021-부산해운대-0158',
  '주소: 부산광역시 해운대구 센텀북대로 60, 9층 901호(재송동, 센텀아이에스타워)',
  '고객센터: 051-782-0998',
  '제휴문의: popomon123@naver.com',
];

export interface FooterProps {
  /** mobile 360 · pc 전체 폭 */
  device?: 'mobile' | 'pc';
  /** 모바일 위쪽 바로가기(오류 신고·서비스 제안·이벤트). Figma type=CustomerCenter */
  showSupportLinks?: boolean;
  /** 사업자 정보를 펼친 상태로 시작 */
  defaultOpen?: boolean;
  /** '연결하기' 버튼을 눌렀을 때 실행할 동작 */
  onConnect?: () => void;
  /** 추가 스타일 */
  className?: string;
}

/** 하단 푸터. Figma `Footer`(8940:44347): 모바일 기본·펼침, 고객센터형, PC */
export function Footer({ device = 'mobile', showSupportLinks, defaultOpen, onConnect, className }: FooterProps) {
  const [open, setOpen] = useState(!!defaultOpen || device === 'pc');
  const infoId = useId();
  const pc = device === 'pc';
  const support = !!showSupportLinks && !pc;
  const connect = (
    <button type="button" onClick={onConnect} className="flex h-[37px] shrink-0 items-center gap-1.5 rounded-[3px] border border-border-default bg-bg-white pr-[13px] pl-[11px] text-[14px] leading-5 font-medium text-text-primary">
      <Icon name="call" variant="filled" size={16} className="text-icon-primary" />
      연결하기
    </button>
  );
  return (
    <footer className={cn('bg-bg-gray font-sans text-text-primary', pc && 'w-full border-t border-border-default px-[60px] pt-[19px] pb-9', !pc && 'w-[360px] max-w-full',
      !pc && (support ? (open ? 'px-5 pt-5 pb-[18px]' : 'px-5 pt-5 pb-[29px]') : open ? 'px-4 pt-4 pb-5' : 'px-4 pt-4 pb-[18px]'), className)}>
      {support && (
        <nav className="flex justify-between pb-8 text-[12px] leading-4">
          {([['Report_Siren', '오류 신고'], ['idea', '서비스 제안'], ['campaign', '이벤트']] as const).map(([ic, t]) => (
            <a key={t} href="#" className="flex w-[106px] items-center gap-1 text-text-primary no-underline">
              <Icon name={ic} variant="filled" className="text-gray-350" />
              {t}
            </a>
          ))}
        </nav>
      )}
      <div className="flex items-center justify-between gap-[7px]">
        <div className="flex flex-col gap-1">
          <strong className={cn('text-[16px]', pc ? 'leading-[22px] font-semibold' : 'leading-6 font-bold')}>포포몬 고객센터</strong>
          <span className={pc ? 'text-b3' : 'text-[12px] leading-4'}>평일 09:30~18:30{pc ? ' (점심시간 12:30 ~ 13:30)' : '(점심시간 12:30~13:30)'}</span>
        </div>
        {connect}
      </div>
      <div className={cn('flex flex-col', pc ? 'mt-5' : support ? 'mt-[34px]' : 'mt-[38px]')}>
        <button type="button" aria-expanded={open} aria-controls={infoId} onClick={() => setOpen((o) => !o)} className="flex h-6 items-center gap-1 self-start text-[14px] leading-5">
          (주)위더스콘텐츠 사업자 정보
          <Icon name={open ? 'arrow-up' : 'arrow-down'} className="text-icon-secondary" />
        </button>
        {open && (
          <ul id={infoId} className={cn('text-text-secondary', pc ? 'mt-3 text-b3' : 'w-[316px] max-w-full text-[12px] leading-[26px]', !pc && (support ? 'mt-3' : 'mt-2'))}>
            {BUSINESS_INFO.map((l) => <li key={l}>{l}</li>)}
          </ul>
        )}
        {pc ? (
          <p className="mt-7 text-b3 text-text-secondary">Copyright © popomon. All rights reserved.</p>
        ) : (
          <nav className={cn('flex h-6 items-center gap-[11px] text-b3 text-text-secondary', support ? (open ? 'mt-3' : 'mt-[9px]') : open ? 'mt-2.5' : 'mt-2')}>
            <a href="#" className="text-inherit no-underline">이용약관</a>
            <i className="h-3 w-px bg-border-default" />
            <a href="#" className="text-inherit no-underline">개인정보 처리방침</a>
            <i className="h-3 w-px bg-border-default" />
            <a href="#" className="text-inherit no-underline">고객센터</a>
          </nav>
        )}
      </div>
    </footer>
  );
}
