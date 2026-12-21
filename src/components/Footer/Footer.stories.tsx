import type { Meta, StoryObj } from '@storybook/react-vite';
import { Footer } from './Footer';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Footer',
  component: Footer,
  parameters: { docs: { description: { component: figmaDoc('하단 푸터. 사업자 정보는 눌러서 펼칩니다(PC는 항상 펼침).', '8940:44347') } } },
  args: { device: 'mobile', showSupportLinks: false, defaultOpen: false },
} satisfies Meta<typeof Footer>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Mobile: Story = { name: 'Default' };
export const MobileOpen: Story = { name: 'Open', args: { defaultOpen: true } };
export const Support: Story = { name: 'CustomerCenter', args: { showSupportLinks: true } };
export const PC: Story = { args: { device: 'pc' }, parameters: { layout: 'fullscreen' } };
