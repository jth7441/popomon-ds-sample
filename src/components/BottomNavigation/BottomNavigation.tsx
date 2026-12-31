import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';
import { Icon, type IconName } from '../Icon/Icon';

export const NAVI_ITEMS = {
  Home: '홈',
  Search_Campaign: '캠페인찾기',
  Search_Influencer: '인플루언서',
  Influencer_Folder: '지원현황',
  Client_Folder: '모집현황',
  Chat: '채팅',
  Login: '로그인',
  MyProfile: '내정보',
  Add_Campaign: '캠페인등록',
  Toolbox: '툴박스',
} as const;
export type NaviItemIcon = keyof typeof NAVI_ITEMS;

/** 메뉴마다 쓰는 아이콘(모두 filled). Figma `NaviItemMO`·`NaviItemPC`와 같습니다. */
const NAVI_ICONS: Record<NaviItemIcon, IconName> = {
  Home: 'home',
  Search_Campaign: 'campaign',
  Search_Influencer: 'Search_Influencer',
  Influencer_Folder: 'campaignmanagement',
  Client_Folder: 'campaignmanagement',
  Chat: 'chatting',
  Login: 'mypage',
  MyProfile: 'mypage',
  Add_Campaign: 'AddCampaign',
  Toolbox: 'Toolbox',
};

export interface NaviItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: NaviItemIcon;
  /** 글자를 바꿀 때 */
  label?: string;
  active?: boolean;
  /** 알림 숫자. 0이나 비우면 숨김 */
  noti?: number;
  /** mobile 72×64 (11px) · pc 96×64 (12px) */
  device?: 'mobile' | 'pc';
}

/** 하단 탭 한 칸. Figma `NaviItemMO`(19606:633) · `NaviItemPC`(19606:723) */
export function NaviItem({ icon, label, active, noti, device = 'mobile', className, ...rest }: NaviItemProps) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      className={cn(
        'relative flex h-16 flex-col items-center border-t bg-bg-white pt-[11px] font-sans',
        device === 'pc' ? 'w-24 border-border-default text-c1' : 'min-w-[72px] flex-1 border-border-secondary text-[11px] leading-4',
        active ? 'text-purple-700' : 'text-text-secondary',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand',
        className,
      )}
      {...rest}
    >
      <span className="relative">
        <Icon name={NAVI_ICONS[icon]} variant="filled" />
        {!!noti && (
          <span className="absolute -top-px -right-[5px] flex size-[11px] items-center justify-center rounded-full bg-orange-noti text-[8px] leading-none text-white">
            {noti > 9 ? '9+' : noti}
          </span>
        )}
      </span>
      {label ?? NAVI_ITEMS[icon]}
    </button>
  );
}

/** logout 비로그인 · client 광고주 · influencer. guest는 logout의 예전 이름입니다. */
export type BottomNavUserType = 'influencer' | 'client' | 'logout' | 'guest';
const SETS: Record<'influencer' | 'client' | 'logout', { icon: NaviItemIcon; label?: string }[]> = {
  influencer: [{ icon: 'Home' }, { icon: 'Influencer_Folder' }, { icon: 'Search_Campaign' }, { icon: 'Toolbox' }, { icon: 'MyProfile' }],
  client: [{ icon: 'Home' }, { icon: 'Client_Folder' }, { icon: 'Add_Campaign' }, { icon: 'Toolbox', label: '광고주툴박스' }, { icon: 'MyProfile' }],
  logout: [{ icon: 'Home' }, { icon: 'Search_Campaign' }, { icon: 'Add_Campaign' }, { icon: 'Search_Influencer' }, { icon: 'Login' }],
};

export interface BottomNavProps {
  /** influencer · client(광고주) · logout(비로그인). Figma `userType` */
  userType?: BottomNavUserType;
  active?: NaviItemIcon;
  /** 메뉴를 눌렀을 때 실행할 동작 */
  onChange?: (icon: NaviItemIcon) => void;
  /** 추가 스타일 */
  className?: string;
}

/** 모바일 하단 탭바(375×64). Figma `BottomNav`(19606:815) */
export function BottomNav({ userType = 'influencer', active = 'Home', onChange, className }: BottomNavProps) {
  const items = SETS[userType === 'guest' ? 'logout' : userType];
  return (
    <nav aria-label="주요 메뉴" className={cn('flex w-[375px] max-w-full bg-bg-white', className)}>
      {items.map(({ icon, label }) => (
        <NaviItem key={icon} icon={icon} label={label} active={icon === active} onClick={() => onChange?.(icon)} />
      ))}
    </nav>
  );
}
