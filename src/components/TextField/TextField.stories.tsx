import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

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
  argTypes: { placeholder: { description: '입력하기 전에 보이는 안내 글자' }, disabled: { description: '입력할 수 없는 상태' } },
  args: { placeholder: '플레이스 홀더', label: '', helperText: '', status: 'default', disabled: false, select: false, clearable: true },
} satisfies Meta<typeof TextField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const States: Story = {
  name: '전체 상태',
  parameters: docsOnly('<TextField label="필드 레이블" placeholder="플레이스 홀더" />\n<TextField status="error" helperText="도움 메시지" />'),
  render: () => (
    <DocTable
      rows={[
        ['Default', <TextField placeholder="플레이스 홀더" />],
        ['Filled', <TextField defaultValue="내용 입력" />],
        ['Label', <TextField label="필드 레이블" placeholder="플레이스 홀더" />],
        ['Disabled', <TextField defaultValue="내용 입력" disabled />],
        ['Error', <TextField defaultValue="내용 입력" status="error" helperText="도움 메시지" />],
        ['Success', <TextField defaultValue="내용 입력" status="success" helperText="도움 메시지" />],
        ['Select', <TextField placeholder="플레이스 홀더" select readOnly />],
      ]}
    />
  ),
};
