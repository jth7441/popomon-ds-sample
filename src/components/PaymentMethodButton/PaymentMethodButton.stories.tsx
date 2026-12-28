import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PaymentMethodButton, type PaymentMethod } from './PaymentMethodButton';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Buttons/PaymentMethodButton',
  component: PaymentMethodButton,
  parameters: { docs: { description: { component: figmaDoc('결제 수단 선택 버튼(150×44)입니다.', '19781:166') } } },
  argTypes: { disabled: { description: '누를 수 없는 상태' } },
  args: { method: 'card', selected: false, disabled: false },
} satisfies Meta<typeof PaymentMethodButton>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const ALL: PaymentMethod[] = ['card', 'transfer', 'virtualAccount', 'naver', 'kakao', 'payco'];
export const Group: Story = {
  name: '선택 그룹 예시',
  parameters: docsOnly("<PaymentMethodButton method=\"card\" selected={method === 'card'} onClick={() => setMethod('card')} />"),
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
  parameters: docsOnly('<PaymentMethodButton method="card" selected />'),
  render: () => (
    <DocTable
      cols={['Default', 'Active', 'Disabled']}
      rows={ALL.map((m) => [m, <PaymentMethodButton method={m} />, <PaymentMethodButton method={m} selected />, <PaymentMethodButton method={m} disabled />])}
    />
  ),
};
