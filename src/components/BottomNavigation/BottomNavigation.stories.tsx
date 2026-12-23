import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { BottomNav, NAVI_ITEMS, NaviItem, type NaviItemIcon } from './BottomNavigation';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Bottom Navigation',
  component: BottomNav,
  parameters: { docs: { description: { component: figmaDoc('모바일 하단 탭바(375×64)입니다. 사용자 유형에 따라 메뉴 구성이 달라지며, 인플루언서·광고주는 4번째 칸에 툴박스(광고주는 "광고주툴박스")가 표시됩니다.', '19606:815') } } },
  args: { userType: 'influencer', active: 'Home' },
} satisfies Meta<typeof BottomNav>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const [a, setA] = useState<NaviItemIcon>(args.active ?? 'Home');
    return <BottomNav {...args} active={a} onChange={setA} />;
  },
};
export const UserTypes: Story = {
  name: '사용자 유형별',
  render: () => (
    <div className="grid gap-3 bg-bg-gray p-2">
      <BottomNav userType="influencer" />
      <BottomNav userType="client" active="Client_Folder" />
      <BottomNav userType="logout" active="Search_Campaign" />
    </div>
  ),
};
export const Items: Story = {
  name: 'NaviItem (MO · PC)',
  parameters: { docs: { description: { story: figmaDoc('하단 탭의 단일 메뉴 항목입니다. 모바일 72×64, PC 96×64 크기를 지원합니다.', '19606:633') } } },
  render: () => (
    <div className="grid gap-3 bg-bg-gray p-2">
      {(['mobile', 'pc'] as const).map((d) => (
        <div key={d} className="flex flex-wrap gap-px">
          {(Object.keys(NAVI_ITEMS) as NaviItemIcon[]).map((ic, i) => (
            <NaviItem key={ic} icon={ic} device={d} active={i === 0} noti={ic === 'Chat' ? 1 : undefined} className={d === 'mobile' ? 'flex-none' : ''} />
          ))}
        </div>
      ))}
    </div>
  ),
};
