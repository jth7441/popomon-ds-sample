import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio } from './Selection';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Selections/Radio',
  component: Radio,
  parameters: { docs: { description: { component: figmaDoc('여러 항목 중 하나를 선택하는 라디오 버튼입니다. 같은 `name`으로 그룹이 묶이며, 레이블 크기는 `size`로 고릅니다: PC 폼은 large(16px), 좁은 영역과 모바일은 medium(14px).', '1:40380') } } },
  argTypes: { size: { control: 'inline-radio', options: ['large', 'medium'] }, label: { control: 'text' }, disabled: { description: '선택할 수 없는 상태' }, name: { description: '묶음 이름. 이름이 같은 것끼리 하나만 선택됩니다' } },
  args: { label: '라디오버튼 레이블', size: 'medium', disabled: false, name: 'demo' },
} satisfies Meta<typeof Radio>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Group: Story = {
  name: '그룹 예시',
  parameters: docsOnly('<Radio name="sort" label="최신순" defaultChecked />\n<Radio name="sort" label="인기순" />'),
  render: () => (
    <div role="radiogroup" aria-label="정렬" className="grid gap-2">
      <Radio name="sort" label="최신순" defaultChecked />
      <Radio name="sort" label="인기순" />
      <Radio name="sort" label="마감임박순" />
      <Radio name="sort" label="Disabled" disabled />
    </div>
  ),
};
export const Sizes: Story = {
  name: '크기',
  parameters: docsOnly('<Radio name="sort" size="large" label="레이블" />'),
  render: () => (
    <DocTable
      rows={[
        ['large (16px)', <Radio name="size-l" size="large" className="flex" label="레이블" defaultChecked />],
        ['medium (14px)', <Radio name="size-m" size="medium" className="flex" label="레이블" defaultChecked />],
      ]}
    />
  ),
};
