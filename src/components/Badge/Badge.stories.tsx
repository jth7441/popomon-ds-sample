import type { Meta, StoryObj } from '@storybook/react-vite';
import { CHANNEL_BADGE, ChannelBadge, type ChannelBadgeChannel } from './ChannelBadge';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Chips & Badges/ChannelBadge',
  component: ChannelBadge,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          '캠페인 채널·유형 배지입니다. PC(24px)·MO(18px) 크기를 지원하며, 채널별 고유 브랜드 색은 `CHANNEL_BADGE`에 정의되어 있습니다.',
          '3721:50643',
        ),
      },
    },
  },
  args: { channel: 'Blog', size: 'pc' },
} satisfies Meta<typeof ChannelBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 채널',
  render: () => (
    <div className="grid gap-3">
      {(['pc', 'mo'] as const).map((s) => (
        <div key={s} className="flex max-w-[640px] flex-wrap gap-1.5">
          {(Object.keys(CHANNEL_BADGE) as ChannelBadgeChannel[]).map((c) => <ChannelBadge key={c} channel={c} size={s} />)}
        </div>
      ))}
    </div>
  ),
};
