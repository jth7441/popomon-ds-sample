import type { Meta, StoryObj } from '@storybook/react-vite';
import { Recommend } from './Recommend';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Status',
  component: Recommend,
  parameters: { docs: { description: { component: figmaDoc('추천 등급(매우추천·추천·보통·비추천)을 원형 게이지로 보여 줍니다.', '19747:526') } } },
  args: { level: 'best', device: 'pc' },
} satisfies Meta<typeof Recommend>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 등급',
  render: () => (
    <div className="grid gap-4">
      {(['pc', 'mobile'] as const).map((d) => (
        <div key={d} className="flex items-center gap-4">
          {(['best', 'good', 'normal', 'none'] as const).map((l) => <Recommend key={l} level={l} device={d} />)}
        </div>
      ))}
    </div>
  ),
};
