import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';
import { iconNames } from '../Icon/Icon';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Buttons/Button',
  component: Button,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          'Primary · Secondary 버튼입니다. 크기 4단계(L·M·S·XS) × Solid/Line × 상태(Default·Hover·Pressed·Disabled)를 지원하며 좌우 아이콘을 넣을 수 있습니다.',
          '1:37185',
        ),
      },
    },
  },
  argTypes: {
    children: { control: 'text' },
    disabled: { description: '누를 수 없는 상태' },
    leftIcon: { control: 'select', options: [undefined, ...iconNames] },
    rightIcon: { control: 'select', options: [undefined, ...iconNames] },
  },
  args: { children: '다음', variant: 'primary', buttonStyle: 'solid', size: 'L', disabled: false, fullWidth: false },
  // fullWidth를 켜면 넓어지는 것이 보이도록 모바일 폭을 줍니다.
  decorators: [(S, { args }) => (args.fullWidth ? <div style={{ width: 328 }}><S /></div> : <S />)],
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const SIZES = [['L', 48], ['M', 40], ['S', 32], ['XS', 24]] as const;

export const Primary: Story = {
  parameters: docsOnly('<Button size="L">버튼</Button>\n<Button size="L" buttonStyle="line">버튼</Button>\n<Button size="L" leftIcon="add">추가하기</Button>'),
  render: () => (
    <DocTable
      cols={['Solid', 'Solid Disabled', 'Line', 'Line Disabled', '왼쪽 아이콘', '오른쪽 아이콘']}
      rows={SIZES.map(([s, h]) => [
        `${s} (${h}px)`,
        <Button size={s}>버튼</Button>,
        <Button size={s} disabled>버튼</Button>,
        <Button size={s} buttonStyle="line">버튼</Button>,
        <Button size={s} buttonStyle="line" disabled>버튼</Button>,
        <Button size={s} leftIcon="add">추가하기</Button>,
        <Button size={s} rightIcon="arrow-next">다음</Button>,
      ])}
    />
  ),
};

export const Secondary: Story = {
  parameters: docsOnly('<Button variant="secondary" size="L">버튼</Button>\n<Button variant="secondary" size="L" buttonStyle="line">버튼</Button>'),
  render: () => (
    <DocTable
      cols={['Solid', 'Solid Disabled', 'Line', '왼쪽 아이콘']}
      rows={SIZES.map(([s, h]) => [
        `${s} (${h}px)`,
        <Button variant="secondary" size={s}>버튼</Button>,
        <Button variant="secondary" size={s} disabled>버튼</Button>,
        <Button variant="secondary" size={s} buttonStyle="line">버튼</Button>,
        <Button variant="secondary" size={s} leftIcon="add">추가하기</Button>,
      ])}
    />
  ),
};

export const FullWidth: Story = {
  name: 'Full Width',
  args: { fullWidth: true, children: '신청하기' },
};
