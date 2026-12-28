import type { Meta, StoryObj } from '@storybook/react-vite';
import { Recommend } from './Recommend';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Status',
  component: Recommend,
  parameters: { docs: { description: { component: figmaDoc('추천 등급(매우추천·추천·보통·비추천)을 원형 게이지로 보여 줍니다.', '19747:526') } } },
  argTypes: { className: { control: false } },
  args: { level: 'best', device: 'pc' },
} satisfies Meta<typeof Recommend>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
const LEVELS = ['best', 'good', 'normal', 'none'] as const;

export const All: Story = {
  name: '전체 등급',
  parameters: docsOnly('<Recommend level="best" device="pc" />'),
  render: () => (
    <DocTable
      cols={[...LEVELS]}
      rows={[
        ['pc (84px)', ...LEVELS.map((l) => <Recommend level={l} />)],
        ['mobile (60px)', ...LEVELS.map((l) => <Recommend level={l} device="mobile" />)],
      ]}
    />
  ),
};
