import type { Meta, StoryObj } from '@storybook/react-vite';
import { PROFILE_BADGE, ProfileBadge, type ProfileBadgeType } from './ProfileBadge';
import { SponsorshipCount } from './SponsorshipCount';
import { figmaDoc } from '../../lib/figma';

const meta = {
  title: 'Components/Chips & Badges/ProfileBadge',
  component: ProfileBadge,
  parameters: { docs: { description: { component: figmaDoc('프로필에 표시되는 인증·등급 배지입니다. 아래 4종(Rster~Jlife)은 제휴 교육 배지로 별도 색상을 사용합니다.', '19773:190') } } },
  args: { type: 'Profile' },
} satisfies Meta<typeof ProfileBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 종류',
  render: () => (
    <div className="flex max-w-[560px] flex-wrap gap-2">
      {(Object.keys(PROFILE_BADGE) as ProfileBadgeType[]).map((t) => <ProfileBadge key={t} type={t} />)}
    </div>
  ),
};
export const Sponsorship: Story = {
  name: 'SponsorshipCount (후원 이력)',
  parameters: { docs: { description: { story: figmaDoc('후원(협찬) 이력 횟수를 표시하는 배지입니다. 노쇼 이력은 빨간색으로 강조합니다.', '2077:3847') } } },
  render: () => (
    <div className="flex gap-2">
      <SponsorshipCount count={34} />
      <SponsorshipCount count={1} noShow />
    </div>
  ),
};
