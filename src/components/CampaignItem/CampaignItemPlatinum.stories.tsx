import type { Meta, StoryObj } from '@storybook/react-vite';
import { CampaignItemPlatinum } from './CampaignItemPlatinum';
import sample from '../../assets/images/sample-campaign.jpg';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Item/Platinum',
  component: CampaignItemPlatinum,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          '커넥트관(플래티넘) 가로 카드입니다. `platform`은 pc(435)·mobile(328)을 지원하며, PC에서는 남은 기간이 하단 오른쪽에 표시되고 실구매가는 PC에서만 노출됩니다.',
          '21034:4055',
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
    channels: ['Instagram', 'ReceiptReview'],
    type: '방문형',
    title: '[부산/해운대] 미스터멘션',
    highlight: '7일 남음',
    description: '해운대 오션뷰 2주 살기 숙박 체험',
    point: 50000,
    recruitLabel: '신청',
    applicants: 1210,
    capacity: 15,
  },
} satisfies Meta<typeof CampaignItemPlatinum>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Mobile: Story = {};
export const PC: Story = { args: { platform: 'pc', title: '[부산/해운대] 미스터멘션', description: '그랜드조선 1박 체험 + 리워드' } };

export const Options: Story = {
  name: '옵션 모두 켠 예시',
  args: { selection: 'FirstCome', countries: ['US', 'China', 'Japan', 'Taiwan'], price: { sale: 50000, original: 200000 } },
  render: (args) => (
    <div className="flex flex-col items-start gap-10">
      <CampaignItemPlatinum {...args} platform="mobile" />
      <CampaignItemPlatinum {...args} platform="pc" title="[부산/해운대] 미스터멘션" description="그랜드조선 1박 체험 + 리워드" />
    </div>
  ),
};
