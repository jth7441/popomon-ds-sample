import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl, Tab, TabGroup } from './Tabs';
import { figmaDoc } from '../../lib/figma';

const items = ['홈', '방문', '배송', '기자단', '1:1제안'].map((l, i) => ({ value: String(i), label: l }));

const meta = {
  title: 'Components/Tabs',
  component: TabGroup,
  parameters: {
    docs: { description: { component: figmaDoc('탭 2~5개 묶음. flex(글자 폭, 왼쪽 정렬) · full(균등 분할).', '1:38916') } },
  },
  args: { items: items.slice(0, 3), tabStyle: 'flex', 'aria-label': '캠페인 유형' },
  decorators: [(S) => <div style={{ width: 360 }}><S /></div>],
} satisfies Meta<typeof TabGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Counts: Story = {
  name: '개수별 · 스타일별',
  render: () => (
    <div className="grid gap-3 bg-bg-gray p-2">
      {[2, 3, 4, 5].map((n) => <TabGroup key={'f' + n} items={items.slice(0, n)} />)}
      {[2, 3, 4, 5].map((n) => <TabGroup key={'u' + n} tabStyle="full" items={items.slice(0, n)} />)}
    </div>
  ),
};
export const SingleTab: Story = {
  name: 'Tab (단일 탭)',
  parameters: { docs: { description: { story: figmaDoc('탭 하나. 선택 · 숫자 표시(showCount) · 알림 점(noti).', '1:38854') } } },
  render: () => (
    <div className="flex gap-2">
      <Tab>Tab</Tab>
      <Tab selected>Tab</Tab>
      <Tab count={1}>Tab</Tab>
      <Tab selected count={1} noti>Tab</Tab>
    </div>
  ),
};
export const Segmented: Story = {
  name: 'SegmentedControl',
  parameters: { docs: { description: { story: figmaDoc('2~4칸 세그먼트 컨트롤(320×48).', '1:38993') } } },
  render: () => (
    <div className="grid gap-3">
      {[2, 3, 4].map((n) => (
        <SegmentedControl key={n} aria-label="보기" items={Array.from({ length: n }, (_, i) => ({ value: String(i), label: 'TAB' }))} />
      ))}
    </div>
  ),
};
