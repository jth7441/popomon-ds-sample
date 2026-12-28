import type { Meta, StoryObj } from '@storybook/react-vite';
import { Notification } from './Feedback';
import { figmaDoc } from '../../lib/figma';

const wall = 'linear-gradient(135deg,#ae9afe 0%,#714dfe 45%,#2a2a2a 100%)';
const meta = {
  title: 'Components/Notification',
  component: Notification,
  parameters: {
    docs: { description: { component: figmaDoc('앱 푸시 알림 미리보기(351×66)입니다. 배경이 비치는 Glass(블러) 효과이므로 사진·그라데이션 배경 위에서 확인하세요.', '20436:132') } },
  },
  argTypes: { message: { control: 'text' }, className: { control: false } },
  args: { title: '포포몬', time: '9:41 AM', message: '캠페인에 선정되었어요! 지금 확인해 보세요.', theme: 'dark' },
  decorators: [(S) => <div style={{ background: wall, padding: 24, borderRadius: 12 }}><S /></div>],
} satisfies Meta<typeof Notification>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Dark: Story = {};
export const White: Story = { args: { theme: 'white' } };
