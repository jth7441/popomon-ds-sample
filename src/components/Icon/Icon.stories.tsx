import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Icon, iconNames, iconVariants, type IconName, type IconVariant } from './Icon';
import { iconData } from './iconData';
import { figmaDoc } from '../../lib/figma';

type Entry = { color: boolean };
const isMulti = (n: IconName, v: IconVariant) => {
  const set = iconData[n] as Partial<Record<IconVariant, Entry>>;
  return set[v] ? !set[v]!.color : false;
};
const both = iconNames.filter((n) => iconVariants(n).length === 2).length;

const meta = {
  title: 'Foundations/Icons',
  component: Icon,
  parameters: {
    docs: {
      description: {
        component: figmaDoc(
          `일반 아이콘 ${iconNames.length}종의 목록과 쓰는 법입니다. SNS 채널 아이콘·찜 버튼·터치 영역 버튼(IconButton)은 Components › Icons & Touch Area에 있습니다. ` +
            '이름은 Figma의 `Icons/<이름>` 세트와 같습니다(콜론은 `-`). ' +
            `아이콘마다 Figma \`style\` 옵션처럼 \`variant="stroke"\`(선)와 \`variant="filled"\`(채움)가 있습니다. 두 스타일이 모두 있는 아이콘은 ${both}종이고, 나머지는 한 스타일만 있어 어느 쪽을 골라도 있는 쪽을 그립니다. 기본값은 stroke입니다. ` +
            '단색 아이콘은 `currentColor`를 써서 글자색으로 칠합니다. 색은 `text-icon-primary`·`text-icon-secondary`·`text-icon-tertiary`·`text-icon-white`(옆 글자와 같은 단계), 선택된 아이콘은 `text-primary`를 씁니다. ' +
            '여러 색이 섞인 아이콘(브랜드·일러스트형)은 원래 색을 유지합니다.',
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
  const [only, setOnly] = useState<'all' | 'both' | 'single'>('all');
  const [copied, setCopied] = useState('');
  const list = iconNames.filter((n) => {
    if (!n.toLowerCase().includes(q.toLowerCase())) return false;
    const c = iconVariants(n).length;
    return only === 'all' || (only === 'both' ? c === 2 : c === 1);
  });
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
        {(
          [
            ['all', '전체'],
            ['both', '두 스타일'],
            ['single', '한 스타일만'],
          ] as const
        ).map(([k, t]) => (
          <button
            key={k}
            type="button"
            onClick={() => setOnly(k)}
            className={`h-10 rounded-s border px-3 text-web-b2 ${only === k ? 'border-border-active text-primary' : 'border-border-default text-text-secondary'}`}
          >
            {t}
          </button>
        ))}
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
      <p className="mt-3 text-web-c3 text-text-tertiary">● 표시는 여러 색이 섞여 있어 색을 바꿀 수 없는 아이콘입니다. – 표시는 그 스타일이 아직 없다는 뜻입니다.</p>
    </div>
  );
}

export const AllIcons: Story = {
  name: '전체 아이콘',
  render: () => <Gallery />,
  parameters: { layout: 'padded' },
};
