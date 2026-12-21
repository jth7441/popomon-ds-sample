import type { Meta, StoryObj } from '@storybook/react-vite';
import { FloatingButton } from './FloatingButton';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Buttons/FloatingButton',
  component: FloatingButton,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          '화면 오른쪽 아래에 떠 있는 48px 원형 버튼. `aiRegister`는 Figma에서 세트 밖에 있던 `FloatingBTN/Variant6`(11297:204111)입니다.',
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
  render: () => (
    <div className="flex gap-3">
      {(['talk', 'campaign', 'aiRegister', 'top', 'home', 'customerCenter', 'channel'] as const).map((k) => (
        <FloatingButton key={k} kind={k} />
      ))}
    </div>
  ),
};
