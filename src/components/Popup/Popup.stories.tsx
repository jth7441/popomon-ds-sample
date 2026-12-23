import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Popup } from './Popup';
import { Button } from '../Button/Button';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Popup',
  component: Popup,
  parameters: { docs: { description: { component: figmaDoc('확인 팝업입니다. 버튼 1개·2개 구성을 지원하며 제목 1줄, 본문 2줄을 권장합니다. Esc 키로 닫을 수 있습니다.', '1:40498') } } },
  argTypes: { title: { control: 'text' }, description: { control: 'text' }, cancelLabel: { control: 'text' }, emphasizeConfirm: { control: 'boolean' } },
  args: { title: '텍스트 최대 1줄', description: '텍스트를 입력해 주세요. 최대 2줄을 권장합니다.', confirmLabel: '버튼명', modal: false, onClose: () => {} },
} satisfies Meta<typeof Popup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const OneButton: Story = { name: '버튼 1개' };
export const TwoButtons: Story = { name: '버튼 2개', args: { cancelLabel: '버튼명' } };
export const Membership: Story = {
  name: '예시: 멤버십 권한 부족',
  args: { title: '멤버십 권한 부족', description: '데이터 분석 지표 확인을 위해서\n멤버십 구매가 필요합니다.', confirmLabel: '멤버십 구매하기' },
};
export const AsModal: Story = {
  name: '실제 모달로 띄우기',
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>팝업 열기</Button>
        <Popup {...args} modal open={open} cancelLabel="취소" confirmLabel="확인" onCancel={() => setOpen(false)} onConfirm={() => setOpen(false)} onClose={() => setOpen(false)} />
      </>
    );
  },
};
