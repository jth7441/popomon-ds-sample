import type { Meta, StoryObj } from '@storybook/react-vite';
import { FloatingButton } from './FloatingButton';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocCard, DocCards } = docs;

const meta = {
  title: 'Components/Buttons/FloatingButton',
  component: FloatingButton,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          '화면 오른쪽 아래에 고정되는 48px 원형 플로팅 버튼입니다. `kind`로 톡상담·캠페인·AI 간편 등록(`aiRegister`)·위로가기·홈·고객센터·채널 버튼을 선택합니다.',
          '8940:125417',
        ),
      },
    },
  },
  args: { kind: 'campaign' },
} satisfies Meta<typeof FloatingButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllKinds: Story = {
  name: '전체 종류',
  parameters: docsOnly('<FloatingButton kind="talk" />'),
  render: () => (
    <DocCards>
      {(['talk', 'campaign', 'aiRegister', 'top', 'home', 'customerCenter', 'channel'] as const).map((k) => (
        <DocCard key={k} name={k}><FloatingButton kind={k} /></DocCard>
      ))}
    </DocCards>
  ),
};
