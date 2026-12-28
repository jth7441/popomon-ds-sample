import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentType } from 'react';
import { Icon, iconNames, iconVariants, type IconName, type IconVariant } from './Icon';
import { IconButton, SNS_CHANNELS, SnsIcon, TOUCH_AREA_ICON, WishlistButton, type SnsIconProps, type TouchAreaSize } from '../SnsIcon/SnsIcon';
import { docs, docsOnly } from '../../lib/docs';
import { figmaDoc } from '../../lib/figma';

const { DocCard, DocCards, DocTable } = docs;

const meta = {
  title: 'Foundations/Icons & Touch Area',
  component: Icon,
  subcomponents: { SnsIcon, WishlistButton, IconButton } as Record<string, ComponentType<any>>,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          `Figma Icons & Touch Area 페이지의 일반 아이콘 ${iconNames.length}종, SNS 채널 아이콘, 찜 버튼, 터치 영역 버튼(IconButton)을 제공합니다.\n\n` +
            '- **이름·스타일**: Figma `Icons/<이름>` 세트와 동일하며, `variant="stroke"`(기본)와 `variant="filled"`를 지원합니다.\n' +
            '- **색상**: 모든 아이콘은 `className="text-brand"`나 `color`로 색을 바꿀 수 있습니다. 옆 텍스트와 같은 단계(`text-icon-primary`~`white`), 선택 상태는 `text-brand`를 사용합니다.\n' +
            '- **자기 색이 있는 아이콘**: 찜·포인트·인플루언서 등은 색을 지정하지 않으면 Figma 원본 색으로 표시됩니다.',
          '20767:63',
        ),
      },
    },
  },
  argTypes: {
    name: { control: 'select', options: iconNames },
    variant: { control: 'inline-radio', options: ['stroke', 'filled'] },
    color: { control: 'color', description: '아이콘 색. 비우면 옆 글자색을 따라가고, 자기 색이 있는 아이콘은 Figma 색으로 표시됩니다.', table: { type: { summary: 'string' } } },
    label: { control: false },
  },
  args: { name: 'home', variant: 'stroke', size: 24 },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <div className="text-icon-secondary"><Icon {...args} /></div>,
};

const VARIANT_SAMPLES: IconName[] = ['home', 'bookmark', 'star', 'calendar', 'Check_Circle', 'mail'];

export const Variants: Story = {
  name: 'Stroke와 Filled',
  parameters: docsOnly('<Icon name="home" />\n<Icon name="home" variant="filled" />', '기본은 `stroke`이며, 선택된 탭처럼 강조할 때 `filled`를 사용합니다.'),
  render: () => (
    <DocTable
      cols={VARIANT_SAMPLES}
      colWidth={112}
      rows={[
        ['Stroke', ...VARIANT_SAMPLES.map((n) => <Icon name={n} className="text-icon-secondary" />)],
        ['Filled', ...VARIANT_SAMPLES.map((n) => <Icon name={n} variant="filled" className="text-icon-secondary" />)],
      ]}
    />
  ),
};

function Gallery() {
  const [q, setQ] = useState('');
  const [copied, setCopied] = useState('');
  const list = iconNames.filter((n) => n.toLowerCase().includes(q.toLowerCase()));
  const copy = (n: IconName, v: IconVariant) => {
    const code = v === 'stroke' ? `<Icon name="${n}" />` : `<Icon name="${n}" variant="filled" />`;
    navigator.clipboard?.writeText(code);
    setCopied(code);
  };
  return (
    <div className="w-[960px] max-w-full">
      <div className="mb-4 flex gap-2">
        <input
          className="h-10 flex-1 rounded-4 border border-border-default px-3 text-b3 outline-none focus:border-border-active"
          placeholder="아이콘 이름 검색"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <p className="mb-3 text-c1 text-text-secondary">
        {list.length}종 · 왼쪽 Stroke, 오른쪽 Filled · 아이콘을 누르면 코드가 복사됩니다 {copied && `· 복사됨: ${copied}`}
      </p>
      <DocCards full width={124}>
        {list.map((n) => (
          <DocCard key={n} name={n}>
            {iconVariants(n).map((v) => (
              <button key={v} type="button" title={`${n} · ${v}`} onClick={() => copy(n, v)} className="rounded-4 p-0.5 text-icon-secondary hover:bg-bg-gray hover:text-brand">
                <Icon name={n} variant={v} />
              </button>
            ))}
          </DocCard>
        ))}
      </DocCards>
    </div>
  );
}

export const AllIcons: Story = {
  name: '전체 아이콘',
  render: () => <Gallery />,
  parameters: { layout: 'padded', ...docsOnly('<Icon name="home" />\n<Icon name="home" variant="filled" />') },
};

/** 값을 바꿔 보는 화면. 문서에는 전체 목록(SnsAll)만 보여 줍니다. */
export const Sns: StoryObj<SnsIconProps> = {
  name: 'SNS Playground',
  tags: ['!autodocs'],
  args: { channel: 'Instagram', active: true, size: 24 },
  argTypes: {
    channel: { control: 'select', options: SNS_CHANNELS },
    active: { control: 'boolean' },
  },
  parameters: {
    controls: { include: ['channel', 'active', 'size'] },
  },
  render: ({ channel, active, size }) => <SnsIcon channel={channel} active={active} size={size} />,
};

export const SnsAll: Story = {
  name: 'SNS 채널',
  parameters: docsOnly(
    '<SnsIcon channel="Instagram" />\n<SnsIcon channel="Instagram" active={false} />',
    figmaDoc('SNS·커머스 채널 아이콘(24px)입니다. 왼쪽이 기본, 오른쪽이 비활성(`active={false}`)이며, 아래 이름을 `channel`에 넣어 사용합니다.', '2012:20320'),
  ),
  render: () => (
    <DocCards perRow={8}>
      {SNS_CHANNELS.map((c) => (
        <DocCard key={c} name={c}>
          <SnsIcon channel={c} />
          <SnsIcon channel={c} active={false} />
        </DocCard>
      ))}
    </DocCards>
  ),
};

function WishlistDemo({ defaultActive = false }: { defaultActive?: boolean }) {
  const [on, setOn] = useState(defaultActive);
  return <DocCard name={on ? 'On' : 'Off'}><WishlistButton active={on} onChange={setOn} /></DocCard>;
}

export const Wishlist: Story = {
  name: 'WishlistButton (찜)',
  parameters: docsOnly('<WishlistButton defaultActive onChange={(on) => {}} />', figmaDoc('찜하기 토글 버튼입니다. 눌러서 켜고 끌 수 있습니다.', '5357:57256')),
  render: () => (
    <DocCards>
      <WishlistDemo defaultActive />
      <WishlistDemo />
    </DocCards>
  ),
};

const TOUCH_AREAS: TouchAreaSize[] = [32, 40, 44, 48];

export const TouchArea: Story = {
  name: 'IconButton (터치 영역)',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: figmaDoc(
          '붉은색은 누를 수 있는 범위(터치 영역)이며, 실제 버튼에는 보이지 않습니다. `size` 기본값은 44입니다.',
          '20526:1342',
        ),
      },
      source: { language: 'tsx', code: '<IconButton icon="home" label="홈" size={44} />' },
    },
  },
  render: () => (
    <table className="text-center text-b3 text-text-primary">
      <tbody>
        <tr>
          <td />
          {TOUCH_AREAS.map((s) => (
            <td key={s} className="w-24 pb-4 align-middle">
              <IconButton icon="home" label={`홈 ${s}`} size={s} className="rounded-none bg-red-warning/20 align-middle hover:bg-red-warning/20" />
            </td>
          ))}
        </tr>
        <tr className="border-t border-border-default">
          <th className="w-24 py-2.5 text-left font-normal text-text-secondary">터치 영역</th>
          {TOUCH_AREAS.map((s) => <td key={s} className="font-semibold">{s}</td>)}
        </tr>
        <tr className="border-t border-border-default">
          <th className="py-2.5 text-left font-normal text-text-secondary">아이콘</th>
          {TOUCH_AREAS.map((s) => <td key={s}>{TOUCH_AREA_ICON[s]}</td>)}
        </tr>
      </tbody>
    </table>
  ),
};
