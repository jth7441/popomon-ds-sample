import type { Meta, StoryObj } from '@storybook/react-vite';
import { Loader } from '../Feedback/Feedback';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  parameters: { docs: { description: { component: figmaDoc('로딩 애니메이션입니다. Figma의 8프레임을 순차 재생하며, 시스템의 `prefers-reduced-motion`(동작 줄이기) 설정이 켜져 있으면 멈춥니다.', '5775:64143') } } },
  argTypes: { label: { control: false }, className: { control: false } },
  args: { size: 52, speed: 120 },
} satisfies Meta<typeof Loader>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
