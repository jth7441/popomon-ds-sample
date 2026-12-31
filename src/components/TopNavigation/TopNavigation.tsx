import { useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Graphic } from '../../lib/Graphic';
import { Icon, type IconName } from '../Icon/Icon';
import { IconButton } from '../SnsIcon/SnsIcon';
import { TabGroup, type TabItem } from '../Tabs/Tabs';

export function Logo({ height = 30, className }: { height?: number; className?: string }) {
  return <Graphic name="brand/popomon-logo" height={height} label="popomon" className={className} />;
}

export interface NaviTopProps {
  /** 아래에 붙는 탭. 있으면 Figma type=NaviTop-Tab */
  tabs?: TabItem[];
  /** 지금 선택된 탭을 코드에서 직접 정할 때 */
  tab?: string;
  /** 탭을 눌렀을 때 실행할 동작 */
  onTabChange?: (v: string) => void;
  /** 검색 아이콘을 눌렀을 때 실행할 동작 */
  onSearch?: () => void;
  /** 메시지 아이콘을 눌렀을 때 실행할 동작 */
  onMessage?: () => void;
  /** 알림 아이콘을 눌렀을 때 실행할 동작 */
  onAlarm?: () => void;
  /** 전체 메뉴 아이콘을 눌렀을 때 실행할 동작 */
  onMenu?: () => void;
  /** 추가 스타일 */
  className?: string;
}

/** 모바일 상단 바(로고 + 아이콘 4개). Figma `NaviTop`(1:40198) */
export function NaviTop({ tabs, tab, onTabChange, onSearch, onMessage, onAlarm, onMenu, className }: NaviTopProps) {
  return (
    <header className={cn('w-[360px] max-w-full bg-white font-sans', className)}>
      <div className={cn('flex justify-between pr-2', tabs ? 'h-[57px] items-start pt-[9px] pl-5' : 'h-16 items-center pl-[21px]')}>
        <a href="/" aria-label="포포몬 홈" className={cn('flex', tabs && 'pt-1')}>
          <Logo />
        </a>
        <nav className="flex">
          <IconButton size={40} iconSize={24} icon="search" label="검색" onClick={onSearch} />
          <IconButton size={40} iconSize={24} icon="Comment" label="메시지" onClick={onMessage} />
          <IconButton size={40} iconSize={24} icon="alarm_On" label="알림" onClick={onAlarm} />
          <IconButton size={40} iconSize={24} icon="menu" label="전체 메뉴" onClick={onMenu} />
        </nav>
      </div>
      {tabs && <TabGroup items={tabs} value={tab} onChange={onTabChange} aria-label="카테고리" className="shadow-[inset_0_-1px_0_var(--color-border-default)]" />}
    </header>
  );
}

export interface PageHeaderAction {
  icon: IconName;
  label: string;
  onClick?: () => void;
}

export interface PageHeaderProps {
  title: ReactNode;
  onBack?: () => void;
  /** 오른쪽 아이콘 0~3개 (Figma icon-1 ~ icon-3) */
  actions?: PageHeaderAction[];
  className?: string;
}

/** 모바일 페이지 제목 바(높이 57). Figma `PageHeader`(1:40241) */
export function PageHeader({ title, onBack, actions = [], className }: PageHeaderProps) {
  return (
    <header className={cn('relative flex h-[57px] w-[360px] max-w-full items-start justify-between bg-white px-2 pt-[9px] font-sans', className)}>
      <h1 className="pointer-events-none absolute inset-x-0 top-4 truncate px-24 text-center text-t1 text-text-primary">{title}</h1>
      <IconButton size={40} iconSize={24} icon="arrow-back" label="뒤로 가기" onClick={onBack} />
      <div className="flex">
        {actions.slice(0, 3).map((a) => <IconButton size={40} iconSize={24} key={a.label} icon={a.icon} label={a.label} onClick={a.onClick} />)}
      </div>
    </header>
  );
}

export interface MobileNavigationProps {
  title: ReactNode;
  onBack?: () => void;
  /** 오른쪽 공유 버튼 (Figma Navigation+Button) */
  onShare?: () => void;
  className?: string;
}

/** 모바일 내비게이션 바(높이 56, 뒤로가기 + 제목). Figma `Navigation`(1998:10293) */
export function MobileNavigation({ title, onBack, onShare, className }: MobileNavigationProps) {
  return (
    <header className={cn('relative flex h-14 w-[360px] max-w-full items-center justify-between bg-bg-white px-3 font-sans', className)}>
      <h1 className="pointer-events-none absolute inset-x-0 top-4 truncate px-20 text-center text-t1 text-text-primary">{title}</h1>
      <IconButton size={40} iconSize={24} icon="arrow-back" label="뒤로 가기" onClick={onBack} />
      {onShare && <IconButton size={40} iconSize={24} icon="Share" label="공유하기" onClick={onShare} />}
    </header>
  );
}

export type NaviTopPCUser = 'Logout' | 'Client' | 'Influencer';

export interface NaviTopPCMenu {
  label: string;
  href?: string;
  /** 메뉴 아래 핑크 말풍선 (예: AI자동매칭) */
  badge?: string;
  /** 마우스를 올리면 바 아래에 펼쳐지는 하위 메뉴. Figma `NaviTopPC/SubMenu`(21061:22) */
  children?: { label: string; href?: string }[];
}

const CLIENT_MENUS: NaviTopPCMenu[] = [
  { label: '홈' }, { label: '캠페인' }, { label: '인플루언서 찾기' }, { label: '채팅' }, { label: '부가서비스' },
  { label: '커넥트', badge: 'AI자동매칭' }, { label: '광고대행 문의' },
];

/** user에 맞는 기본 메뉴. 인플루언서는 커넥트·광고대행 문의가 없습니다. */
export function naviTopPCMenus(user: NaviTopPCUser = 'Logout'): NaviTopPCMenu[] {
  return user === 'Influencer' ? CLIENT_MENUS.slice(0, 5) : CLIENT_MENUS;
}

export interface NaviTopPCProps {
  /** 로그인 상태. Figma `user` (Logout · Client 광고주 · Influencer). 없으면 userName이 있을 때 Client */
  user?: NaviTopPCUser;
  /** 메뉴 목록. 없으면 user에 맞는 기본 메뉴 */
  menus?: NaviTopPCMenu[];
  activeMenu?: string;
  /** 하위 메뉴에서 선택된 항목 */
  activeSubMenu?: string;
  /** 하위 메뉴를 펼쳐 둘 메뉴 이름 (Figma subMenu 켜기). 평소에는 마우스를 올리면 펼쳐집니다 */
  openMenu?: string;
  /** 로그인한 사용자 이름 */
  userName?: string;
  /** 프로필 사진 주소. 없으면 이름 첫 글자 */
  avatarSrc?: string;
  searchPlaceholder?: string;
  className?: string;
}

/** PC 상단 내비게이션(높이 84). Figma `NaviTopPC`(7059:82272) */
export function NaviTopPC({
  user,
  menus,
  activeMenu = '홈',
  activeSubMenu,
  openMenu,
  userName,
  avatarSrc,
  searchPlaceholder = '캠페인명/지역 검색',
  className,
}: NaviTopPCProps) {
  const who: NaviTopPCUser = user ?? (userName ? 'Client' : 'Logout');
  const list = menus ?? naviTopPCMenus(who);
  const name = userName ?? (who === 'Influencer' ? '인플루언서' : '광고주');
  const [hovered, setHovered] = useState<string>();
  const sub = list.find((m) => m.label === (hovered ?? openMenu))?.children;
  return (
    <header
      onMouseLeave={() => setHovered(undefined)}
      className={cn('relative flex h-[84px] w-full min-w-[1280px] items-start justify-between border-b border-border-default bg-white px-[60px] pt-[22px] font-sans', className)}
    >
      <div className="flex shrink-0 items-center gap-[84px]">
        <a href="/" aria-label="포포몬 홈" className="flex">
          <Logo height={40} />
        </a>
        <nav className="flex">
          {list.map((m) => (
            <a
              key={m.label}
              href={m.href ?? '#'}
              aria-current={m.label === activeMenu ? 'page' : undefined}
              aria-haspopup={m.children ? 'true' : undefined}
              aria-expanded={m.children ? m.children === sub : undefined}
              onMouseEnter={() => setHovered(m.label)}
              onFocus={() => setHovered(m.label)}
              className={cn('relative flex h-[38px] items-center px-[18px] text-[16px] leading-[22px] font-semibold whitespace-nowrap no-underline first:pl-0',
                m.label === activeMenu ? 'text-brand' : 'text-text-secondary hover:text-text-primary')}
            >
              {m.label}
              {m.badge && (
                <span className="absolute top-[38px] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center drop-shadow-[0_0_3.5px_rgb(0_0_0/0.25)]">
                  <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden><path d="M5 0l5 6H0z" fill="#ff5894" /></svg>
                  <span className="-mt-px rounded-4 bg-[#ff5894] px-2.5 py-1 text-[12px] leading-4 font-semibold whitespace-nowrap text-white">{m.badge}</span>
                </span>
              )}
            </a>
          ))}
        </nav>
      </div>
      {/* 화면이 좁으면 검색창만 줄고, 로그인·이름은 줄바꿈되지 않습니다. */}
      <div className={cn('flex h-10 min-w-0 items-center', who !== 'Logout' && 'gap-5')}>
        <div className="flex h-9 min-w-0 items-start gap-2 pt-1.5">
          <label className="relative flex h-[30px] w-[321px] min-w-0 items-start border-b-[1.5px] border-gray-700">
            <span className="sr-only">검색</span>
            <input className="mt-0.5 h-5 min-w-0 flex-1 bg-transparent pl-2.5 text-b3 text-text-primary outline-none placeholder:text-text-primary" placeholder={searchPlaceholder} />
            <Icon name="search" className="shrink-0 text-icon-secondary" />
          </label>
          <button type="button" aria-label="알림" className="shrink-0 text-icon-secondary"><Icon name="alarm_On" /></button>
        </div>
        {who === 'Logout' ? (
          <span className="mr-4 flex shrink-0 gap-4 px-4 text-b3 whitespace-nowrap text-black">
            <a href="#" className="no-underline text-inherit">로그인</a>
            <a href="#" className="no-underline text-inherit">회원가입</a>
          </span>
        ) : (
          <button type="button" className="flex h-10 shrink-0 items-center gap-2 rounded-[20px] p-1 text-[16px] leading-[22px] font-bold whitespace-nowrap text-text-primary hover:bg-bg-gray">
            {avatarSrc ? (
              <img src={avatarSrc} alt="" className="size-8 rounded-full object-cover" />
            ) : (
              <span className="flex size-8 items-center justify-center rounded-full bg-yellow-200 text-c2 text-text-primary">{name.slice(0, 1)}</span>
            )}
            <span className="flex items-center">
              {name}
              <Icon name="dropdown" variant="filled" className="text-icon-secondary" />
            </span>
          </button>
        )}
        <button type="button" aria-label="전체 메뉴" className="shrink-0 text-icon-secondary"><Icon name="menu" /></button>
      </div>
      {sub && sub.length > 0 && (
        <nav aria-label="하위 메뉴" className="absolute top-full left-0 z-10 flex h-14 w-full gap-8 bg-white pl-[279px]">
          {sub.map((s) => (
            <a
              key={s.label}
              href={s.href ?? '#'}
              aria-current={s.label === activeSubMenu ? 'page' : undefined}
              className={cn('flex items-center text-[16px] leading-[22px] font-semibold whitespace-nowrap no-underline',
                s.label === activeSubMenu ? 'text-brand' : 'text-text-secondary hover:text-text-primary')}
            >
              {s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
