import type { Meta, StoryObj } from '@storybook/react-vite';
import { Loader } from '../Feedback/Feedback';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  parameters: { docs: { description: { component: figmaDoc('로딩 애니메이션. Figma의 8프레임을 차례로 보여 줍니다. 시스템의 "동작 줄이기"가 켜져 있으면 멈춥니다.', '5775:64143') } } },
  args: { size: 52, speed: 120 },
} satisfies Meta<typeof Loader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
