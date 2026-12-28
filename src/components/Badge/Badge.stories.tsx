import type { Meta, StoryObj } from '@storybook/react-vite';
import { CHANNEL_BADGE, ChannelBadge, type ChannelBadgeChannel } from './ChannelBadge';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocCard, DocCards } = docs;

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
  argTypes: { className: { control: false } },
  args: { channel: 'Blog', size: 'pc' },
} satisfies Meta<typeof ChannelBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 채널',
  parameters: docsOnly('<ChannelBadge channel="Blog" />\n<ChannelBadge channel="Blog" size="mo" />', '위가 PC, 가운데가 MO이며, 맨 아래 이름을 `channel`에 넣어 사용합니다.'),
  render: () => (
    <DocCards perRow={5} width={160}>
      {(Object.keys(CHANNEL_BADGE) as ChannelBadgeChannel[]).map((c) => (
        <DocCard key={c} name={c} stack>
          <ChannelBadge channel={c} />
          <ChannelBadge channel={c} size="mo" />
        </DocCard>
      ))}
    </DocCards>
  ),
};
