import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Textfields',
  component: TextField,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          '입력 필드(328×48)입니다. Focus 시 Primary 테두리와 지우기 버튼이 표시되며, `status`로 Error · Success 상태를 표현합니다.',
          '1:39422',
        ),
      },
    },
  },
  args: { placeholder: '플레이스 홀더', label: '', helperText: '', status: 'default', disabled: false, select: false },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  name: '전체 상태',
  render: () => (
    <div className="grid gap-5">
      <TextField placeholder="플레이스 홀더" />
      <TextField defaultValue="내용입력" />
      <TextField label="필드 레이블" placeholder="플레이스 홀더" />
      <TextField defaultValue="내용입력" disabled />
      <TextField defaultValue="내용 입력" status="error" helperText="도움 메시지" />
      <TextField defaultValue="내용 입력" status="success" helperText="도움 메시지" />
      <TextField placeholder="플레이스 홀더" select readOnly />
    </div>
  ),
};
