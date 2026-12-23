import type { Meta, StoryObj } from '@storybook/react-vite';
import { SelectionBadge } from './SelectionBadge';
import { CountryFlags } from './CountryFlags';
import { figmaDoc } from '../../lib/figma';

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
  args: { type: 'FirstCome', size: 'm' },
} satisfies Meta<typeof SelectionBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체',
  render: () => (
    <div className="flex items-center gap-4">
      <SelectionBadge type="FirstCome" size="l" />
      <SelectionBadge type="PremierOnly" size="l" />
      <SelectionBadge type="FirstCome" size="m" />
      <SelectionBadge type="PremierOnly" size="m" />
    </div>
  ),
};

/** 국기 묶음. 따로 문서 페이지를 두지 않고 여기서 함께 봅니다. Figma `CountryFlags`(21037:4609) */
export const Flags: Story = {
  name: 'CountryFlags (국기)',
  render: () => (
    <div className="flex items-center gap-4">
      {(['l', 'm', 's', 'xs'] as const).map((s) => (
        <CountryFlags key={s} size={s} countries={['US', 'China', 'Japan', 'Taiwan']} />
      ))}
      <CountryFlags size="l" countries={['Korea', 'US', 'Japan']} />
    </div>
  ),
};
