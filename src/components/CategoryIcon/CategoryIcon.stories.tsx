import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { CATEGORIES, CategoryIcon, type Category } from './CategoryIcon';
import { Chip } from '../Chip/Chip';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocCard, DocCards } = docs;

const meta = {
  title: 'Components/Category',
  component: CategoryIcon,
  parameters: { docs: { description: { component: figmaDoc('카테고리 아이콘(20px)입니다. 활성(`active`) 상태는 컬러, 비활성 상태는 회색으로 표시됩니다.', '5884:65697') } } },
  argTypes: { className: { control: false } },
  args: { category: 'Food', active: true, size: 20 },
} satisfies Meta<typeof CategoryIcon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 카테고리',
  parameters: docsOnly('<CategoryIcon category="Food" />\n<CategoryIcon category="Food" active={false} />', '왼쪽이 활성, 오른쪽이 비활성이며, 아래 이름을 `category`에 넣어 사용합니다.'),
  render: () => (
    <DocCards perRow={6}>
      {(Object.keys(CATEGORIES) as Category[]).map((c) => (
        <DocCard key={c} name={c}>
          <CategoryIcon category={c} />
          <CategoryIcon category={c} active={false} />
        </DocCard>
      ))}
    </DocCards>
  ),
};
export const WithChip: Story = {
  name: '칩과 함께 쓰기',
  parameters: docsOnly('<Chip selected>\n  <CategoryIcon category="Food" />\n  맛집\n</Chip>'),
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
