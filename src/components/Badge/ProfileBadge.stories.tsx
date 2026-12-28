import type { Meta, StoryObj } from '@storybook/react-vite';
import { PROFILE_BADGE, ProfileBadge, type ProfileBadgeType } from './ProfileBadge';
import { SponsorshipCount } from './SponsorshipCount';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocCard, DocCards } = docs;

const meta = {
  title: 'Components/Chips & Badges/ProfileBadge',
  component: ProfileBadge,
  parameters: { docs: { description: { component: figmaDoc('프로필에 표시되는 인증·등급 배지입니다. 아래 4종(Rster~Jlife)은 제휴 교육 배지로 별도 색상을 사용합니다.', '19773:190') } } },
  argTypes: { className: { control: false } },
  args: { type: 'Profile' },
} satisfies Meta<typeof ProfileBadge>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const All: Story = {
  name: '전체 종류',
  parameters: docsOnly('<ProfileBadge type="Profile" />'),
  render: () => (
    <DocCards perRow={4} width={208}>
      {(Object.keys(PROFILE_BADGE) as ProfileBadgeType[]).map((t) => <DocCard key={t} name={t}><ProfileBadge type={t} /></DocCard>)}
    </DocCards>
  ),
};
export const Sponsorship: Story = {
  name: 'SponsorshipCount (후원 이력)',
  parameters: docsOnly('<SponsorshipCount count={34} />\n<SponsorshipCount count={1} noShow />', figmaDoc('후원(협찬) 이력 횟수를 표시하는 배지입니다. 노쇼 이력은 빨간색으로 강조합니다.', '2077:3847')),
  render: () => (
    <DocCards>
      <DocCard name="후원 이력"><SponsorshipCount count={34} /></DocCard>
      <DocCard name="노쇼 이력"><SponsorshipCount count={1} noShow /></DocCard>
    </DocCards>
  ),
};
