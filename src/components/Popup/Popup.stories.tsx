import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { useArgs, useEffect } from 'storybook/preview-api';
import { Popup } from './Popup';
import { Button } from '../Button/Button';
import { cn } from '../../lib/cn';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Popup',
  component: Popup,
  parameters: { layout: 'fullscreen', docs: { description: { component: figmaDoc('확인 팝업입니다. 버튼 1개·2개 구성을 지원하며 제목 1줄, 본문 2줄을 권장합니다. Esc 키로 닫을 수 있습니다.', '1:40498') } } },
  argTypes: { title: { control: 'text' }, description: { control: 'text' }, cancelLabel: { control: 'text' }, emphasizeConfirm: { control: 'boolean' }, className: { control: false } },
  args: { title: '텍스트 최대 1줄', description: '텍스트를 입력해 주세요. 최대 2줄을 권장합니다.', confirmLabel: '버튼명', cancelLabel: '', emphasizeConfirm: false, modal: false, open: true, onClose: () => {} },
  // 실제로 띄울 때와 같은 딤드 배경. modal이면 팝업이 직접 배경을 깝니다.
  decorators: [
    (S, { args, viewMode }) =>
      args.modal ? <S /> : <div className={cn('flex items-center justify-center bg-black/50 py-14', viewMode === 'story' && 'min-h-screen')}><S /></div>,
  ],
} satisfies Meta<typeof Popup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  // 취소 버튼을 넣으면 실제 기본값처럼 확인 버튼 강조가 같이 켜집니다.
  decorators: [
    (S, { args }) => {
      const [, setArgs] = useArgs();
      const two = !!args.cancelLabel;
      useEffect(() => setArgs({ emphasizeConfirm: two }), [two]);
      return <S />;
    },
  ],
};

export const OneButton: Story = { name: '버튼 1개' };
export const TwoButtons: Story = { name: '버튼 2개', args: { cancelLabel: '버튼명', emphasizeConfirm: true } };
export const Membership: Story = {
  name: '예시: 멤버십 권한 부족',
  args: { title: '멤버십 권한 부족', description: '데이터 분석 지표 확인을 위해서\n멤버십 구매가 필요합니다.', confirmLabel: '멤버십 구매하기' },
};
export const AsModal: Story = {
  name: '실제 모달로 띄우기',
  parameters: { layout: 'centered' },
  args: { emphasizeConfirm: true, modal: true },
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
