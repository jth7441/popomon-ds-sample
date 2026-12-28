import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox, CheckboxMark, RadioMark } from './Selection';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Selections/Checkbox',
  component: Checkbox,
  parameters: {
    docs: { description: { component: figmaDoc('체크박스입니다. 형태(round · square · simple)와 상태(Default · Checked · Disabled)를 지원하며, 레이블을 비우면 아이콘만 표시합니다. 레이블 크기는 `size`로 고릅니다: PC 폼은 large(16px), 좁은 영역과 모바일은 medium(14px).', '1:40420') } },
  },
  argTypes: { size: { control: 'inline-radio', options: ['large', 'medium'] }, label: { control: 'text' }, disabled: { description: '선택할 수 없는 상태' }, defaultChecked: { table: { disable: true } } },
  args: { label: '체크박스 레이블', size: 'medium', shape: 'round', disabled: false, defaultChecked: false },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
const SHAPES = ['round', 'square', 'simple'] as const;

export const AllStates: Story = {
  name: '전체 상태',
  parameters: docsOnly('<Checkbox shape="round" label="레이블" defaultChecked />'),
  render: () => (
    <DocTable
      cols={[...SHAPES]}
      colWidth={120}
      rows={[
        ['Default', ...SHAPES.map((s) => <Checkbox className="flex" shape={s} label="레이블" />)],
        ['Checked', ...SHAPES.map((s) => <Checkbox className="flex" shape={s} label="레이블" defaultChecked />)],
        ['Disabled', ...SHAPES.map((s) => <Checkbox className="flex" shape={s} label="레이블" disabled />)],
      ]}
    />
  ),
};
export const Sizes: Story = {
  name: '크기',
  parameters: docsOnly('<Checkbox size="large" label="레이블" />'),
  render: () => (
    <DocTable
      rows={[
        ['large (16px)', <Checkbox size="large" className="flex" label="레이블" defaultChecked />],
        ['medium (14px)', <Checkbox size="medium" className="flex" label="레이블" defaultChecked />],
      ]}
    />
  ),
};
export const SelectMarks: Story = {
  name: '선택 표시 아이콘(Select)',
  parameters: docsOnly('<RadioMark checked />\n<CheckboxMark shape="square" checked />', figmaDoc('목록 항목 옆에 쓰는 표시 전용 아이콘입니다. 입력 요소 없이 모양만 그립니다.', '19633:209')),
  render: () => (
    <DocTable
      cols={['Default', 'Checked']}
      colWidth={96}
      rows={[
        ['RadioMark', <RadioMark />, <RadioMark checked />],
        ['CheckboxMark', <CheckboxMark shape="square" />, <CheckboxMark shape="square" checked />],
      ]}
    />
  ),
};
