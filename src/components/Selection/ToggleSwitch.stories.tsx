import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToggleSwitch } from './Selection';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Selections/ToggleSwitch',
  component: ToggleSwitch,
  parameters: { docs: { description: { component: figmaDoc('설정을 즉시 켜고 끄는 토글 스위치(35×20)입니다. 켜짐 상태에는 Green-Positive 색상을 사용합니다.', '1:40405') } } },
  args: { 'aria-label': '알림 받기', defaultChecked: true, disabled: false },
} satisfies Meta<typeof ToggleSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const OnOff: Story = {
  name: '켜짐 · 꺼짐',
  render: () => (
    <div className="flex gap-4">
      <ToggleSwitch aria-label="꺼짐" />
      <ToggleSwitch aria-label="켜짐" defaultChecked />
    </div>
  ),
};
