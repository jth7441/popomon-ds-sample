import type { Meta, StoryObj } from '@storybook/react-vite';
import { SelectionBadge } from './SelectionBadge';
import { CountryFlags } from './CountryFlags';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocTable } = docs;

const meta = {
  title: 'Components/Item/SelectionBadge',
  component: SelectionBadge,
  parameters: {
    docs: {
      description: {
        component: figmaDoc('캠페인 썸네일 오른쪽 아래에 표시되는 원형 배지입니다. `size`는 l(54px, PC 메인·커넥트관)과 m(44px, 모바일·추천)을 지원합니다.', '21037:4168'),
      },
    },
  },
  argTypes: { className: { control: false } },
  args: { type: 'FirstCome', size: 'm' },
} satisfies Meta<typeof SelectionBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 종류',
  parameters: docsOnly('<SelectionBadge type="FirstCome" size="l" />'),
  render: () => (
    <DocTable
      cols={['FirstCome', 'PremierOnly']}
      colWidth={120}
      rows={[
        ['l (54px)', <SelectionBadge type="FirstCome" size="l" />, <SelectionBadge type="PremierOnly" size="l" />],
        ['m (44px)', <SelectionBadge type="FirstCome" size="m" />, <SelectionBadge type="PremierOnly" size="m" />],
      ]}
    />
  ),
};

export const Flags: Story = {
  name: 'CountryFlags (국기)',
  parameters: docsOnly("<CountryFlags size=\"l\" countries={['US', 'China', 'Japan']} />", figmaDoc('해외 캠페인의 진행 국가를 겹쳐서 표시합니다. `countries`에 넣은 순서대로 그립니다.', '21037:4609')),
  render: () => (
    <DocTable
      cols={['1개국', '2개국', '4개국']}
      colWidth={104}
      rows={([['l', 20], ['m', 18], ['s', 16], ['xs', 14]] as const).map(([s, px]) => [
        `${s} (${px}px)`,
        <CountryFlags size={s} countries={['Korea']} />,
        <CountryFlags size={s} countries={['US', 'Japan']} />,
        <CountryFlags size={s} countries={['US', 'China', 'Japan', 'Taiwan']} />,
      ])}
    />
  ),
};
