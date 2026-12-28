import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { BottomNav, NAVI_ITEMS, NaviItem, type NaviItemIcon } from './BottomNavigation';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocCard, DocCards, DocTable } = docs;

const meta = {
  title: 'Components/Bottom Navigation',
  component: BottomNav,
  parameters: { docs: { description: { component: figmaDoc('모바일 하단 탭바(375×64)입니다. 사용자 유형에 따라 메뉴 구성이 달라지며, 인플루언서·광고주는 4번째 칸에 툴박스(광고주는 "광고주툴박스")가 표시됩니다.', '19606:815') } } },
  argTypes: { active: { table: { disable: true } }, className: { control: false } },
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
  parameters: docsOnly('<BottomNav userType="client" active="Client_Folder" />'),
  render: () => (
    <DocTable
      rows={[
        ['influencer', <div className="border-x border-b border-border-default"><BottomNav userType="influencer" /></div>],
        ['client', <div className="border-x border-b border-border-default"><BottomNav userType="client" active="Client_Folder" /></div>],
        ['logout', <div className="border-x border-b border-border-default"><BottomNav userType="logout" active="Search_Campaign" /></div>],
      ]}
    />
  ),
};
export const Items: Story = {
  name: 'NaviItem (MO · PC)',
  parameters: docsOnly('<NaviItem icon="Home" device="mobile" active />\n<NaviItem icon="Chat" device="pc" noti={1} />', figmaDoc('하단 탭의 단일 메뉴 항목입니다. 왼쪽이 모바일(72×64), 오른쪽이 PC(96×64)이며, 아래 이름을 `icon`에 넣어 사용합니다.', '19606:633')),
  render: () => (
    <DocCards perRow={5} width={178}>
      {(Object.keys(NAVI_ITEMS) as NaviItemIcon[]).map((ic, i) => (
        <DocCard key={ic} name={ic}>
          {(['mobile', 'pc'] as const).map((d) => (
            <NaviItem key={d} icon={ic} device={d} active={i === 0} noti={ic === 'Chat' ? 1 : undefined} className="flex-none" />
          ))}
        </DocCard>
      ))}
    </DocCards>
  ),
};
