import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Footer',
  component: Footer,
  parameters: { docs: { description: { component: figmaDoc('하단 푸터입니다. 모바일에서는 사업자 정보를 눌러 펼칠 수 있으며 PC에서는 항상 펼쳐진 상태로 표시됩니다.', '8940:44347') } } },
  argTypes: { defaultOpen: { table: { disable: true } }, className: { control: false } },
  args: { device: 'mobile', showSupportLinks: false, defaultOpen: false },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mobile: Story = { name: 'Default' };
export const MobileOpen: Story = { name: 'Open', args: { defaultOpen: true } };
export const Support: Story = { name: 'CustomerCenter', args: { showSupportLinks: true } };
export const PC: Story = { args: { device: 'pc' }, parameters: { layout: 'fullscreen' } };
