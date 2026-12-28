import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { ToggleSwitch } from './Selection';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocCard, DocCards } = docs;

const meta = {
  title: 'Components/Selections/ToggleSwitch',
  component: ToggleSwitch,
  parameters: { docs: { description: { component: figmaDoc('설정을 즉시 On/Off 하는 토글 스위치(35×20)입니다. On 상태에는 Green-Positive 색상을 사용합니다.', '1:40405') } } },
  argTypes: { disabled: { description: '켜고 끌 수 없는 상태' }, defaultChecked: { table: { disable: true } } },
  args: { 'aria-label': '알림 받기', defaultChecked: true, disabled: false },
} satisfies Meta<typeof ToggleSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
function ToggleDemo({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return <DocCard name={on ? 'On' : 'Off'}><ToggleSwitch aria-label="알림 받기" checked={on} onChange={(e) => setOn(e.target.checked)} /></DocCard>;
}

export const OnOff: Story = {
  name: 'On / Off',
  parameters: docsOnly('<ToggleSwitch aria-label="알림 받기" defaultChecked />'),
  render: () => (
    <DocCards>
      <ToggleDemo defaultOn />
      <ToggleDemo />
    </DocCards>
  ),
};
