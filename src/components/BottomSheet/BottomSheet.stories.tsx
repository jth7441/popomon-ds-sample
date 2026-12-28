import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { BottomSheet } from './BottomSheet';
import { Button } from '../Button/Button';
import { Radio } from '../Selection/Selection';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Sheets',
  component: BottomSheet,
  parameters: { docs: { description: { component: figmaDoc('모바일 바텀시트(360px)입니다. 상단 제목·닫기 버튼, 본문 영역, 하단 Primary 버튼으로 구성됩니다.', '1:40752') } } },
  argTypes: { title: { control: 'text' }, className: { control: false } },
  args: { title: '타이틀', actionLabel: '확인', modal: false, open: true, onClose: () => {} },
} satisfies Meta<typeof BottomSheet>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <div className="bg-black/40 pt-10">
      <BottomSheet {...args}>
        <div role="radiogroup" className="grid gap-3 py-2">
          <Radio name="s" label="최신순" defaultChecked />
          <Radio name="s" label="인기순" />
          <Radio name="s" label="마감임박순" />
        </div>
      </BottomSheet>
    </div>
  ),
};
export const AsModal: Story = {
  name: '실제로 띄우기',
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>시트 열기</Button>
        <BottomSheet title="정렬" open={open} actionLabel="적용" onAction={() => setOpen(false)} onClose={() => setOpen(false)}>
          <p className="py-2 text-b3 text-text-secondary">바깥을 누르거나 X를 누르면 닫힙니다.</p>
        </BottomSheet>
      </>
    );
  },
};
