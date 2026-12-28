import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast } from './Feedback';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: { docs: { description: { component: figmaDoc('짧은 안내 메시지를 띄우는 토스트(328px)입니다. 경고 톤이며 오른쪽에 액션 버튼(`actionType="button"`) 또는 텍스트 링크(`actionType="text"`)를 추가할 수 있습니다.', '20625:718') } } },
  argTypes: { message: { control: 'text' }, actionLabel: { control: 'text' }, actionType: { control: 'inline-radio', options: ['button', 'text'] }, className: { control: false } },
  args: { message: 'Text' },
} satisfies Meta<typeof Toast>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { actionLabel: 'Button' } };

export const Default: Story = {};
export const WithButton: Story = { name: 'Button', args: { actionLabel: 'Button' } };
export const WithTextButton: Story = { name: 'Button_Text', args: { actionLabel: 'Button', actionType: 'text' } };
