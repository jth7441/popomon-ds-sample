import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Feedback';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: { docs: { description: { component: figmaDoc('잠시 떠오르는 안내 메시지(328). 경고 톤이며 오른쪽에 빨간 작은 버튼(`actionType="button"`)이나 글자+화살표(`actionType="text"`)를 붙일 수 있습니다.', '20625:718') } } },
  argTypes: { message: { control: 'text' }, actionLabel: { control: 'text' }, actionType: { control: 'inline-radio', options: ['button', 'text'] } },
  args: { message: 'Text' },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { actionLabel: 'Button' } };

export const Default: Story = {};
export const WithButton: Story = { name: 'Button', args: { actionLabel: 'Button' } };
export const WithTextButton: Story = { name: 'Button_Text', args: { actionLabel: 'Button', actionType: 'text' } };
