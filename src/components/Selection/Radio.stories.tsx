import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio } from './Selection';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Selections/Radio',
  component: Radio,
  parameters: { docs: { description: { component: figmaDoc('여러 항목 중 하나만 고를 때. 같은 `name`을 주면 묶입니다. 레이블 크기는 `size`로 고릅니다: PC 폼은 large(16px), 좁은 곳과 모바일은 medium(14px).', '1:40380') } } },
  argTypes: { size: { control: 'inline-radio', options: ['large', 'medium'] } },
  args: { label: '라디오버튼 레이블', size: 'medium', disabled: false, name: 'demo' },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Group: Story = {
  name: '그룹 예시',
  render: () => (
    <div role="radiogroup" aria-label="정렬" className="grid gap-2">
      <Radio name="sort" label="최신순" defaultChecked />
      <Radio name="sort" label="인기순" />
      <Radio name="sort" label="마감임박순" />
      <Radio name="sort" label="비활성" disabled />
    </div>
  ),
};
export const Sizes: Story = {
  name: '크기',
  render: () => (
    <div className="grid gap-3">
      <Radio name="size-l" size="large" label="Large 16px" defaultChecked />
      <Radio name="size-m" size="medium" label="Medium 14px" defaultChecked />
    </div>
  ),
};
