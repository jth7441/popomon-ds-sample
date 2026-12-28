import type { Meta, StoryObj } from '@storybook/react-vite';
import { CampaignItemRec } from './CampaignItemRec';
import sample from '../../assets/images/sample-campaign.jpg';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Item/Rec',
  component: CampaignItemRec,
  parameters: {
    docs: {
      description: {
        component: figmaDoc('추천 영역 가로 카드입니다. `platform`은 pc(420, 썸네일 90)·mobile(328, 썸네일 88)을 지원하며, 실구매가는 PC에서만 노출됩니다.', '21038:5764'),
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
    channels: ['Xiaohongshu', 'ReceiptReview'],
    type: '구매형',
    title: '[부산/해운대] 미스터맨션',
    highlight: '7일 남음',
    description: '부산 2주 살기',
    point: 50000,
    recruitLabel: '선착순',
    applicants: 10,
    capacity: 15,
    selection: 'FirstCome',
  },
} satisfies Meta<typeof CampaignItemRec>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Mobile: Story = {};
export const PC: Story = {
  args: { platform: 'pc', channels: ['Blog', 'ReceiptReview'], type: '방문형', title: '[부산/해운대] 풀빌라 호텔', description: '오션뷰 풀빌라 1박 숙박 및 조식 2인 체험권' },
};

export const Options: Story = {
  name: '옵션 모두 켠 예시',
  args: { countries: ['US', 'China', 'Japan', 'Taiwan'], price: { sale: 50000, original: 200000 } },
  render: (args) => (
    <div className="flex flex-col items-start gap-10">
      <CampaignItemRec {...args} platform="mobile" />
      <CampaignItemRec {...args} platform="pc" channels={['Blog', 'ReceiptReview']} type="방문형" title="[부산/해운대] 풀빌라 호텔" />
    </div>
  ),
};
