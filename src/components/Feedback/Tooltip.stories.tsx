import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tooltip } from './Feedback';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: { docs: { description: { component: figmaDoc('위쪽 가운데 꼬리가 달린 말풍선 툴팁입니다. 검정·흰색(그림자 포함) 테마를 지원하며 글자 크기는 모두 14px입니다.', '5380:58221') } } },
  argTypes: { children: { control: 'text' }, className: { control: false } },
  args: { children: 'Tooltip Black', theme: 'black' },
} satisfies Meta<typeof Tooltip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Black: Story = {};
export const White: Story = { args: { theme: 'white', children: '포인트는 캠페인 완료 후 지급돼요.' } };
