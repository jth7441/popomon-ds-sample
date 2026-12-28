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
    docs: { description: { component: figmaDoc('드롭다운 메뉴입니다. Off(닫힘) · Open(열림) · More(더보기) 형태를 지원합니다.', '19991:641') } },
  },
  argTypes: { value: { control: false }, defaultValue: { table: { disable: true } }, placeholder: { control: false }, className: { control: false } },
  args: { options, defaultValue: 'default', defaultOpen: false, 'aria-label': '정렬' },
  // 목록이 펼쳐질 높이를 비워 둡니다. key는 defaultOpen을 바꾸면 바로 보이게 합니다.
  decorators: [(S, { args }) => <div key={String(args.defaultOpen)} style={{ minHeight: 186 }}><S /></div>],
} satisfies Meta<typeof Dropdown>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Open: Story = { name: 'Open', args: { defaultOpen: true, defaultValue: 'o1' } };
export const More: Story = {
  name: 'More',
  render: () => <MoreMenu defaultOpen items={options.slice(1)} />,
  decorators: [(S) => <div style={{ width: 140, textAlign: 'right' }}><S /></div>],
};
