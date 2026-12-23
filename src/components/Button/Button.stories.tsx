import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { iconNames } from '../Icon/Icon';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Buttons/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          'Primary · Secondary 버튼입니다. 크기 4단계(L·M·S·XS) × Solid/Line × 상태(Default·Pressed·Disabled)를 지원하며 좌우 아이콘을 넣을 수 있습니다.',
          '1:37185',
        ),
      },
    },
  },
  argTypes: {
    leftIcon: { control: 'select', options: [undefined, ...iconNames] },
    rightIcon: { control: 'select', options: [undefined, ...iconNames] },
  },
  args: { children: '다음', variant: 'primary', buttonStyle: 'solid', size: 'L', disabled: false },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Primary: Story = {
  render: () => (
    <div className="grid gap-3">
      {(['L', 'M', 'S', 'XS'] as const).map((s) => (
        <div key={s} className="flex items-center gap-2">
          <span className="w-6 text-web-c3 text-text-tertiary">{s}</span>
          <Button size={s}>버튼</Button>
          <Button size={s} disabled>버튼</Button>
          <Button size={s} buttonStyle="line">버튼</Button>
          <Button size={s} buttonStyle="line" disabled>버튼</Button>
          <Button size={s} leftIcon="add">추가하기</Button>
          <Button size={s} rightIcon="arrow-next">다음</Button>
        </div>
      ))}
    </div>
  ),
};

export const Secondary: Story = {
  render: () => (
    <div className="grid gap-3">
      {(['L', 'M', 'S', 'XS'] as const).map((s) => (
        <div key={s} className="flex items-center gap-2">
          <span className="w-6 text-web-c3 text-text-tertiary">{s}</span>
          <Button variant="secondary" size={s}>버튼</Button>
          <Button variant="secondary" size={s} disabled>버튼</Button>
          <Button variant="secondary" size={s} buttonStyle="line">버튼</Button>
          <Button variant="secondary" size={s} leftIcon="add">추가하기</Button>
        </div>
      ))}
    </div>
  ),
};

export const FullWidth: Story = {
  name: 'Full Width',
  args: { fullWidth: true, children: '신청하기' },
  decorators: [(S) => <div style={{ width: 328 }}><S /></div>],
};
