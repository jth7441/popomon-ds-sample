import type { Meta, StoryObj } from '@storybook/react-vite';
import { GlassSurface, IosHomeIndicator, IosStatusBar } from './Mockup';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/UI Components (MO)',
  component: IosStatusBar,
  parameters: { docs: { description: { component: figmaDoc('화면 목업용 iOS 상태 표시줄과 홈 인디케이터. 실제 앱 화면에는 OS가 그리므로 개발에서는 쓰지 않습니다.', '1998:10155') } } },
} satisfies Meta<typeof IosStatusBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const StatusBar: Story = {};
export const HomeIndicator: Story = { render: () => <IosHomeIndicator /> };
export const Glass: Story = {
  name: 'GlassSurface (글래스 효과)',
  parameters: { docs: { description: { story: figmaDoc('반투명 글래스 면. 배경 이미지·그라데이션 위에서 씁니다.', '20300:323') } } },
  render: () => (
    <div className="flex items-center justify-center rounded-l p-10" style={{ background: 'linear-gradient(135deg,#ae9afe,#714dfe 50%,#ffd700)' }}>
      <GlassSurface>Glass</GlassSurface>
    </div>
  ),
};
