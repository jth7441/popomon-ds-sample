import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentType, type CSSProperties } from 'react';
import { Icon, iconNames, iconVariants, type IconName, type IconVariant } from './Icon';
import { iconData } from './iconData';
import { IconButton, SNS_CHANNELS, SnsIcon, TOUCH_AREA_ICON, WishlistButton, type SnsIconProps, type TouchAreaSize } from '../SnsIcon/SnsIcon';
import { figmaDoc } from '../../lib/figma';

type Entry = { color: boolean };
const isMulti = (n: IconName, v: IconVariant) => {
  const set = iconData[n] as Partial<Record<IconVariant, Entry>>;
  return set[v] ? !set[v]!.color : false;
};

const meta = {
  title: 'Foundations/Icons & Touch Area',
  component: Icon,
  subcomponents: { SnsIcon, WishlistButton, IconButton } as Record<string, ComponentType<any>>,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          `Figma Icons & Touch Area 페이지의 일반 아이콘 ${iconNames.length}종, SNS 채널 아이콘, 찜 버튼, 터치 영역 버튼(IconButton)을 제공합니다.\n\n` +
            '- **이름·스타일**: Figma `Icons/<이름>` 세트와 동일하며(콜론은 `-`), `variant="stroke"`(기본)와 `variant="filled"`를 지원합니다.\n' +
            '- **단색 아이콘**: `currentColor` 기반이라 글자색으로 색상을 바꿉니다. 옆 텍스트와 같은 단계(`text-icon-primary`~`white`), 선택 상태는 `text-primary`를 사용합니다.\n' +
            '- **고정 색 아이콘**: 브랜드 색이 포함된 아이콘(찜·포인트·인플루언서 등)은 Figma 원본 색을 유지합니다.',
          '20767:63',
        ),
      },
    },
  },
  argTypes: {
    name: { control: 'select', options: iconNames },
    variant: { control: 'inline-radio', options: ['stroke', 'filled'] },
    color: { control: 'color' },
  },
  args: { name: 'home', variant: 'stroke', size: 24 },
} satisfies Meta<typeof Icon>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => <Icon {...args} style={{ color: (args as { color?: string }).color ?? 'var(--color-text-primary)' }} />,
};

export const Variants: Story = {
  name: 'Stroke와 Filled',
  render: () => (
    <div className="flex flex-col gap-3 text-text-primary">
      {(['home', 'bookmark', 'star', 'calendar', 'Check_Circle', 'mail'] as IconName[]).map((n) => (
        <div key={n} className="flex items-center gap-4">
          <code className="w-[120px] text-web-c3 text-text-secondary">{n}</code>
          <Icon name={n} variant="stroke" />
          <Icon name={n} variant="filled" />
        </div>
      ))}
      <pre className="mt-2 text-web-c3 text-text-secondary">{`<Icon name="home" />                    // stroke (기본)
<Icon name="home" variant="filled" />   // 선택된 탭 등`}</pre>
    </div>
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
          className="h-10 flex-1 rounded-s border border-border-default px-3 text-web-b2 outline-none focus:border-border-active"
          placeholder="아이콘 이름 검색"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <p className="mb-3 text-web-c3 text-text-secondary">
        {list.length}종 · 왼쪽 Stroke, 오른쪽 Filled · 아이콘을 누르면 코드가 복사됩니다 {copied && `· 복사됨: ${copied}`}
      </p>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-2">
        {list.map((n) => {
          const vs = iconVariants(n);
          return (
            <div key={n} className="flex flex-col items-center gap-2 rounded-m border border-border-default bg-bg-white px-1 py-3 text-text-primary">
              <div className="flex gap-2">
                {(['stroke', 'filled'] as IconVariant[]).map((v) =>
                  vs.includes(v) ? (
                    <button
                      key={v}
                      type="button"
                      title={`${n} · ${v}`}
                      onClick={() => copy(n, v)}
                      className="rounded-s p-0.5 hover:bg-bg-gray hover:text-primary"
                    >
                      <Icon name={n} variant={v} />
                    </button>
                  ) : (
                    <span key={v} title={`${v} 없음`} className="flex size-7 items-center justify-center text-mo-c3 text-text-tertiary">
                      –
                    </span>
                  ),
                )}
              </div>
              <span className="w-full truncate text-center text-mo-c3 text-text-secondary">
                {n}
                {vs.some((v) => isMulti(n, v)) && ' ●'}
              </span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-web-c3 text-text-tertiary">● 표시는 Figma 색 그대로 고정된 아이콘입니다(브랜드 색·여러 색). 글자색으로 바꿀 수 없습니다.</p>
    </div>
  );
}

export const AllIcons: Story = {
  name: '전체 아이콘',
  render: () => <Gallery />,
  parameters: { layout: 'padded' },
};

export const Sns: StoryObj<SnsIconProps> = {
  name: 'SNS 채널',
  args: { channel: 'Instagram', active: true, size: 24 },
  argTypes: {
    channel: { control: 'select', options: SNS_CHANNELS },
    active: { control: 'boolean' },
  },
  parameters: {
    controls: { include: ['channel', 'active', 'size'] },
    docs: { description: { story: figmaDoc('SNS·커머스 채널 아이콘(24px)입니다. `active={false}`로 비활성 회색 버전을 표시합니다.', '2012:20320') } },
  },
  render: ({ channel, active, size }) => <SnsIcon channel={channel} active={active} size={size} />,
};

export const SnsAll: Story = {
  name: 'SNS 전체 채널',
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-3">{SNS_CHANNELS.map((c) => <SnsIcon key={c} channel={c} />)}</div>
      <div className="flex flex-wrap gap-3">{SNS_CHANNELS.map((c) => <SnsIcon key={c} channel={c} active={false} />)}</div>
    </div>
  ),
};

export const Wishlist: Story = {
  name: 'WishlistButton (찜)',
  parameters: { controls: { disable: true }, docs: { description: { story: figmaDoc('찜하기 토글 버튼입니다. 눌러서 켜고 끌 수 있습니다.', '5357:57256') } } },
  render: () => (
    <div className="flex gap-3">
      <WishlistButton defaultActive />
      <WishlistButton />
    </div>
  ),
};

/** 터치 영역 표시용 색(Figma 문서 그림과 같은 색). 실제 버튼에는 칠해지지 않습니다. */
const AREA = '#f2b3d5';
const DIM = '#e8178a';

export const TouchArea: Story = {
  name: 'IconButton (터치 영역)',
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: figmaDoc(
          '아이콘을 넣는 버튼입니다. 붉은색 박스는 누를 수 있는 범위(터치 영역)를 보여 주는 표시이며, 실제 버튼에는 나타나지 않습니다.\n\n' +
            '- **크기**: `size`로 32, 40, 44(기본), 48을 지원합니다.\n' +
            '- **아이콘**: 터치 영역에 맞춰 16, 20, 24, 24px로 자동 적용됩니다.',
          '20526:1342',
        ),
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex items-end gap-10">
        {([32, 40, 44, 48] as TouchAreaSize[]).map((s) => (
          <div key={s} className="flex flex-col items-center gap-1">
            <IconButton icon="home" variant="filled" label={`홈 ${s}`} size={s} className="rounded-none bg-(--area) hover:bg-(--area) [&_svg]:bg-white" style={{ '--area': AREA } as CSSProperties} />
            <div className="relative flex h-3 items-center justify-center border-x" style={{ width: s, borderColor: DIM }}>
              <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2" style={{ background: DIM }} />
              <span className="relative rounded-[1px] px-px text-[9px] leading-[9px] font-medium text-white" style={{ background: DIM }}>{s}</span>
            </div>
            <span className="text-mo-c3 whitespace-nowrap text-text-primary">Icon {TOUCH_AREA_ICON[s]}px</span>
          </div>
        ))}
      </div>
      <pre className="text-web-c3 text-text-secondary">{`<IconButton icon="home" label="홈" />             // 터치 영역 44, 아이콘 24 (기본)
<IconButton icon="home" label="홈" size={32} />   // 터치 영역 32, 아이콘 16`}</pre>
    </div>
  ),
};
