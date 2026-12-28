import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Chip } from './Chip';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Chips & Badges/Chip',
  component: Chip,
  parameters: { docs: { description: { component: figmaDoc('필터·카테고리 선택용 칩(높이 40px, 완전 둥근 모서리)입니다.', '1:39105') } } },
  argTypes: { children: { description: '칩 안의 글자' } },
  args: { children: '텍스트', kind: 'default', selected: false },
} satisfies Meta<typeof Chip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const AllStates: Story = {
  name: '전체 상태',
  parameters: docsOnly('<Chip kind="check" selected>텍스트</Chip>'),
  render: () => (
    <DocTable
      cols={['Default', 'Selected']}
      colWidth={136}
      rows={(['default', 'check', 'dropdown'] as const).map((k) => [k, <Chip kind={k}>텍스트</Chip>, <Chip kind={k} selected>텍스트</Chip>])}
    />
  ),
};
export const FilterGroup: Story = {
  name: '필터 예시',
  parameters: docsOnly('<Chip kind="check" selected={on} onClick={() => setOn(!on)}>맛집</Chip>'),
  render: () => {
    const all = ['전체', '맛집', '뷰티', '숙박', '여행', '생활'];
    const [on, setOn] = useState(['전체']);
    return (
      <div className="flex w-[360px] flex-wrap gap-2">
        {all.map((t) => (
          <Chip key={t} kind="check" selected={on.includes(t)} onClick={() => setOn((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]))}>
            {t}
          </Chip>
        ))}
      </div>
    );
  },
};
