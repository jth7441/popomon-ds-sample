import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, CheckboxMark, RadioMark } from './Selection';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Selections/Checkbox',
  component: Checkbox,
  parameters: {
    docs: { description: { component: figmaDoc('체크박스입니다. 형태(round · square · simple)와 상태(Default · Checked · Disabled)를 지원하며, 레이블을 비우면 아이콘만 표시합니다. 레이블 크기는 `size`로 고릅니다: PC 폼은 large(16px), 좁은 영역과 모바일은 medium(14px).', '1:40420') } },
  },
  argTypes: { size: { control: 'inline-radio', options: ['large', 'medium'] } },
  args: { label: '체크박스 레이블', size: 'medium', shape: 'round', disabled: false, defaultChecked: false },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: '전체 상태',
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      {(['round', 'square', 'simple'] as const).map((s) => (
        <div key={s} className="grid gap-2">
          <Checkbox shape={s} label="Default" />
          <Checkbox shape={s} label="Checked" defaultChecked />
          <Checkbox shape={s} label="Disabled" disabled />
        </div>
      ))}
    </div>
  ),
};
export const Sizes: Story = {
  name: '크기',
  render: () => (
    <div className="grid gap-3">
      <Checkbox size="large" label="Large 16px" defaultChecked />
      <Checkbox size="medium" label="Medium 14px" defaultChecked />
    </div>
  ),
};
export const SelectMarks: Story = {
  name: '선택 표시 아이콘(Select)',
  parameters: { docs: { description: { story: figmaDoc('목록 항목 옆에 쓰는 표시 전용 아이콘입니다. 입력 요소 없이 모양만 그립니다.', '19633:209') } } },
  render: () => (
    <div className="flex gap-3">
      <RadioMark /> <RadioMark checked /> <CheckboxMark shape="square" /> <CheckboxMark shape="square" checked />
    </div>
  ),
};
