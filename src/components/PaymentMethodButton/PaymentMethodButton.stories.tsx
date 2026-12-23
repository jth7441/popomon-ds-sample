import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PaymentMethodButton, type PaymentMethod } from './PaymentMethodButton';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Buttons/PaymentMethodButton',
  component: PaymentMethodButton,
  parameters: { docs: { description: { component: figmaDoc('결제 수단 선택 버튼(150×44)입니다.', '19781:166') } } },
  args: { method: 'card', selected: false, disabled: false },
} satisfies Meta<typeof PaymentMethodButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const ALL: PaymentMethod[] = ['card', 'transfer', 'virtualAccount', 'naver', 'kakao', 'payco'];
export const Group: Story = {
  name: '선택 그룹 예시',
  render: () => {
    const [v, setV] = useState<PaymentMethod>('card');
    return (
      <div className="grid w-[316px] grid-cols-2 gap-2">
        {ALL.map((m) => (
          <PaymentMethodButton key={m} method={m} selected={v === m} onClick={() => setV(m)} />
        ))}
      </div>
    );
  },
};
export const States: Story = {
  name: '전체 상태',
  render: () => (
    <div className="grid grid-cols-3 gap-2">
      {ALL.flatMap((m) => [
        <PaymentMethodButton key={m + 'd'} method={m} />,
        <PaymentMethodButton key={m + 's'} method={m} selected />,
        <PaymentMethodButton key={m + 'x'} method={m} disabled />,
      ])}
    </div>
  ),
};
