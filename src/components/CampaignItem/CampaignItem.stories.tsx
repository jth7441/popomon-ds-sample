import type { Meta, StoryObj } from '@storybook/react-vite';
import { CampaignItem } from './CampaignItem';
import sample from '../../assets/images/sample-campaign.jpg';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Item/Default',
  component: CampaignItem,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          '메인 리스트 캠페인 카드입니다. `platform`은 pc(280)·mobile(156)을 지원하며, 원형 배지(`selection`)·국기(`countries`)·실구매가(`price`)는 값을 넣을 때만 표시됩니다.',
          '21033:3937',
        ),
      },
    },
  },
  argTypes: {
    platform: { control: 'inline-radio', options: ['pc', 'mobile'] },
    selection: { control: 'inline-radio', options: [undefined, 'FirstCome', 'PremierOnly'] },
    countries: { control: 'check', options: ['Korea', 'US', 'China', 'Japan', 'Taiwan'] },
    href: { control: false },
    className: { control: false },
  },
  args: {
    platform: 'mobile',
    image: sample,
    channels: ['Blog'],
    type: '방문형',
    title: '[부산/해운대] 그랜드조선',
    highlight: '5일 남음',
    description: '호텔 2주 숙박권',
    point: 50000,
    recruitLabel: '신청',
    applicants: 8312,
    capacity: 5,
    selection: 'FirstCome',
  },
} satisfies Meta<typeof CampaignItem>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Mobile: Story = {};
export const PC: Story = { args: { platform: 'pc' } };

export const Options: Story = {
  name: '옵션 모두 켠 예시',
  args: { countries: ['US', 'China', 'Japan', 'Taiwan'], price: { sale: 20000, original: 200000 } },
  render: (args) => (
    <div className="flex items-start gap-10">
      <CampaignItem {...args} platform="mobile" />
      <CampaignItem {...args} platform="pc" />
    </div>
  ),
};

export const Grid: Story = {
  name: '목록 예시 (Mobile)',
  render: (args) => (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6">
      <CampaignItem {...args} />
      <CampaignItem {...args} channels={['Instagram']} type="배송형" title="[전국] 비건 스킨케어 3종 세트" highlight="D-1" description="정품 3종" point={20000} applicants={120} capacity={30} selection={undefined} />
      <CampaignItem {...args} channels={['YouTube']} title="[서울/성수] 브런치 카페 체험" highlight="12일 남음" description="2인 식사권" selection="PremierOnly" />
      <CampaignItem {...args} title="아주 긴 캠페인 제목이 들어가면 말줄임으로 처리됩니다" countries={['US', 'Japan']} />
    </div>
  ),
};
