import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton, SNS_CHANNELS, SnsIcon, WishlistButton } from './SnsIcon';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Icons & Touch Area',
  component: SnsIcon,
  parameters: { docs: { description: { component: figmaDoc('Figma Icons & Touch Area 페이지의 컴포넌트(SNS 채널 아이콘, 찜 버튼, 40×40 IconButton)입니다. 일반 아이콘 142종(Stroke·Filled)은 Foundations › Icons에 있습니다. SNS·커머스 채널 아이콘(24). `active=false`면 회색 버전(있는 채널만).', '2012:20320') } } },
  args: { channel: 'Instagram', active: true, size: 24 },
} satisfies Meta<typeof SnsIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 채널',
  render: () => (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-3">{SNS_CHANNELS.map((c) => <SnsIcon key={c} channel={c} />)}</div>
      <div className="flex flex-wrap gap-3">{SNS_CHANNELS.map((c) => <SnsIcon key={c} channel={c} active={false} />)}</div>
    </div>
  ),
};
export const Wishlist: Story = {
  name: 'WishlistButton (찜)',
  parameters: { docs: { description: { story: figmaDoc('찜하기 토글. 눌러서 켜고 끕니다.', '5357:57256') } } },
  render: () => (
    <div className="flex gap-3">
      <WishlistButton defaultActive />
      <WishlistButton />
    </div>
  ),
};
export const TouchArea: Story = {
  name: 'IconButton (터치 영역)',
  render: () => (
    <div className="flex gap-1">
      <IconButton icon="search" label="검색" />
      <IconButton icon="Comment" label="메시지" />
      <IconButton icon="alarm_On" label="알림" />
      <IconButton icon="menu" label="메뉴" />
    </div>
  ),
};
