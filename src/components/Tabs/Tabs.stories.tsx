import type { Meta, StoryObj } from '@storybook/react-vite';
import { SegmentedControl, Tab, TabGroup } from './Tabs';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const items = ['홈', '방문', '배송', '기자단', '1:1제안'].map((l, i) => ({ value: String(i), label: l }));

const { DocCard, DocCards, DocTable } = docs;

const meta = {
  title: 'Components/Tabs',
  component: TabGroup,
  parameters: {
    docs: { description: { component: figmaDoc('탭 2~5개 묶음입니다. `flex`(글자 폭 기준 왼쪽 정렬)와 `full`(균등 분할) 스타일을 지원합니다.', '1:38916') } },
  },
  argTypes: { value: { control: false }, defaultValue: { control: false }, className: { control: false } },
  args: { items: items.slice(0, 3), tabStyle: 'flex', 'aria-label': '캠페인 유형' },
} satisfies Meta<typeof TabGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  decorators: [(S) => <div style={{ width: 360 }}><S /></div>],
};
export const Counts: Story = {
  name: '개수별 · 스타일별',
  parameters: docsOnly('<TabGroup tabStyle="flex" items={items} />\n<TabGroup tabStyle="full" items={items} />'),
  render: () => (
    <DocTable
      cols={['flex', 'full']}
      rows={[2, 3, 4, 5].map((n) => [
        `${n}개`,
        <div className="w-[340px] border border-border-default"><TabGroup items={items.slice(0, n)} /></div>,
        <div className="w-[340px] border border-border-default"><TabGroup tabStyle="full" items={items.slice(0, n)} /></div>,
      ])}
    />
  ),
};
export const SingleTab: Story = {
  name: 'Tab (단일 탭)',
  parameters: docsOnly('<Tab selected count={1} noti>Tab</Tab>', figmaDoc('단일 탭 항목입니다. 선택 상태, 숫자 표시(`count`), 알림 점(`noti`)을 지원합니다.', '1:38854')),
  render: () => (
    <DocCards width={120}>
      <DocCard name="Default"><Tab>Tab</Tab></DocCard>
      <DocCard name="Selected"><Tab selected>Tab</Tab></DocCard>
      <DocCard name="Count"><Tab count={1}>Tab</Tab></DocCard>
      <DocCard name="Selected · Noti"><Tab selected count={1} noti>Tab</Tab></DocCard>
    </DocCards>
  ),
};
export const Segmented: Story = {
  name: 'SegmentedControl',
  parameters: docsOnly("<SegmentedControl aria-label=\"보기\" items={[{ value: 'a', label: 'TAB' }, { value: 'b', label: 'TAB' }]} />", figmaDoc('2~4칸으로 구성된 세그먼트 컨트롤(328×48)입니다.', '1:38993')),
  render: () => (
    <DocTable
      rows={[2, 3, 4].map((n) => [`${n}칸`, <SegmentedControl aria-label="보기" items={Array.from({ length: n }, (_, i) => ({ value: String(i), label: 'TAB' }))} />])}
    />
  ),
};
