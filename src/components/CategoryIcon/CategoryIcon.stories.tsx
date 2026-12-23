import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CATEGORIES, CategoryIcon, type Category } from './CategoryIcon';
import { Chip } from '../Chip/Chip';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Category',
  component: CategoryIcon,
  parameters: { docs: { description: { component: figmaDoc('카테고리 아이콘(20px)입니다. 활성(`active`) 상태는 컬러, 비활성 상태는 회색으로 표시됩니다.', '5884:65697') } } },
  args: { category: 'Food', active: true, size: 20 },
} satisfies Meta<typeof CategoryIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 카테고리',
  render: () => (
    <div className="grid gap-3">
      <div className="flex gap-3">{(Object.keys(CATEGORIES) as Category[]).map((c) => <CategoryIcon key={c} category={c} />)}</div>
      <div className="flex gap-3">{(Object.keys(CATEGORIES) as Category[]).map((c) => <CategoryIcon key={c} category={c} active={false} />)}</div>
    </div>
  ),
};
export const WithChip: Story = {
  name: '칩과 함께 쓰기',
  render: () => {
    const [on, setOn] = useState<Category>('Food');
    return (
      <div className="flex w-[420px] flex-wrap gap-2">
        {(Object.keys(CATEGORIES) as Category[]).map((c) => (
          <Chip key={c} selected={on === c} onClick={() => setOn(c)}>
            <CategoryIcon category={c} active={on === c} />
            {CATEGORIES[c].label}
          </Chip>
        ))}
      </div>
    );
  },
};
