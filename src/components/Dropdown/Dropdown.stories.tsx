import type { Meta, StoryObj } from '@storybook/react-vite';
import { Dropdown, MoreMenu } from './Dropdown';
import { figmaDoc } from '../../lib/figma';

const options = [
  { value: 'default', label: 'Default' },
  { value: 'o1', label: 'Option1' },
  { value: 'o2', label: 'Option2' },
  { value: 'o3', label: 'Option3' },
];

const meta = {
  title: 'Components/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'padded',
    docs: { description: { component: figmaDoc('펼침 목록. 닫힘(Off) · 열림(On) · 더보기(More) 상태가 있습니다.', '19991:641') } },
  },
  args: { options, defaultValue: 'default', 'aria-label': '정렬' },
  decorators: [(S) => <div style={{ minHeight: 220 }}><S /></div>],
} satisfies Meta<typeof Dropdown>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Open: Story = { name: '열림(On)', args: { defaultOpen: true, defaultValue: 'o1' } };
export const More: Story = {
  name: '더보기(More)',
  render: () => <MoreMenu defaultOpen items={options.slice(1)} />,
  decorators: [(S) => <div style={{ paddingLeft: 140 }}><S /></div>],
};
