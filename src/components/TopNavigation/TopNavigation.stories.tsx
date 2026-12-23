import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobileNavigation, NaviTop, NaviTopPC, PageHeader, naviTopPCMenus } from './TopNavigation';
import avatar from '../../assets/images/sample-avatar.png';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Top Navigation',
  component: NaviTop,
  parameters: { docs: { description: { component: figmaDoc('모바일 상단 바(360×64)입니다. 로고와 검색·메시지·알림·메뉴로 구성되며, `tabs`를 넘기면 하단에 탭이 붙습니다.', '1:40198') } } },
  args: {},
} satisfies Meta<typeof NaviTop>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const WithTabs: Story = {
  name: '탭 포함(NaviTop-Tab)',
  args: { tabs: ['홈', '방문', '배송', '기자단', '1:1제안'].map((l, i) => ({ value: String(i), label: l })) },
};
export const Header: Story = {
  name: 'PageHeader',
  parameters: { docs: { description: { story: figmaDoc('모바일 페이지 제목 바(360×57)입니다. 오른쪽에 액션 아이콘을 0~3개 배치할 수 있습니다.', '1:40241') } } },
  render: () => (
    <div className="grid gap-2 bg-bg-gray p-2">
      <PageHeader title="페이지명" />
      <PageHeader title="페이지명" actions={[{ icon: 'home', label: '홈' }]} />
      <PageHeader title="페이지명" actions={[{ icon: 'search', label: '검색' }, { icon: 'home', label: '홈' }]} />
      <PageHeader title="페이지명" actions={[{ icon: 'Share', label: '공유' }, { icon: 'search', label: '검색' }, { icon: 'home', label: '홈' }]} />
    </div>
  ),
};
export const Mobile: Story = {
  name: 'MobileNavigation',
  parameters: { docs: { description: { story: figmaDoc('모바일 서브 페이지 내비게이션 바(360×56)입니다. 뒤로가기, 제목, 선택적 공유 버튼을 제공합니다.', '1998:10293') } } },
  render: () => (
    <div className="grid gap-2 bg-bg-gray p-2">
      <MobileNavigation title="프로필" />
      <MobileNavigation title="프로필" onShare={() => {}} />
    </div>
  ),
};
export const PC: Story = {
  name: 'NaviTopPC',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { story: figmaDoc('PC 상단 내비게이션(높이 84, 최소 폭 1280)입니다. `user`는 Logout·Client(광고주)·Influencer 3가지이며, 인플루언서 메뉴에는 커넥트·광고대행 문의가 제외됩니다. 프로필 사진은 `avatarSrc`로 전달합니다.', '7059:82272') } },
  },
  render: () => (
    <div className="grid gap-16 overflow-x-auto pb-12">
      <NaviTopPC user="Logout" />
      <NaviTopPC user="Client" userName="광고주광고주" avatarSrc={avatar} />
      <NaviTopPC user="Influencer" userName="인플루언서" avatarSrc={avatar} />
    </div>
  ),
};
export const PCSubMenu: Story = {
  name: 'NaviTopPC · 하위 메뉴',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { story: figmaDoc('메뉴에 `children`을 주면 마우스를 올렸을 때 상단 바 바로 아래에 하위 메뉴(높이 56)가 본문 위로 겹쳐 펼쳐집니다. 세 `user` 유형 모두 동일하며, 아래 예시는 `openMenu`로 펼친 상태를 고정해 두었습니다.', '21061:22') } },
  },
  render: () => {
    const sub = [{ label: 'Menu1' }, { label: 'Menu2' }, { label: 'Menu3' }];
    const withSub = (u: 'Logout' | 'Client' | 'Influencer') => naviTopPCMenus(u).map((m) => (m.label === '캠페인' ? { ...m, children: sub } : m));
    return (
      <div className="grid gap-24 overflow-x-auto pb-24">
        <NaviTopPC user="Logout" menus={withSub('Logout')} openMenu="캠페인" activeMenu="캠페인" activeSubMenu="Menu1" />
        <NaviTopPC user="Client" userName="광고주광고주" avatarSrc={avatar} menus={withSub('Client')} openMenu="캠페인" activeMenu="캠페인" activeSubMenu="Menu1" />
        <NaviTopPC user="Influencer" userName="인플루언서" avatarSrc={avatar} menus={withSub('Influencer')} openMenu="캠페인" activeMenu="캠페인" activeSubMenu="Menu1" />
      </div>
    );
  },
};
