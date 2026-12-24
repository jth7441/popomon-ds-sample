import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Foundations/Tokens',
  parameters: { layout: 'padded', docs: { description: { component: 'Figma 변수와 텍스트 스타일을 Tailwind v4 토큰으로 옮긴 값입니다. 원본 파일: `src/styles/tokens.css`' } } },
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

type Row = [figma: string, token: string, cls: string, note?: string];
const css = (t: string) => `var(--color-${t})`;

const SEMANTIC: [string, Row[]][] = [
  ['Text', [
    ['Text/Primary', 'text-primary', 'text-text-primary', 'gray-750'],
    ['Text/Secondary', 'text-secondary', 'text-text-secondary', 'gray-550'],
    ['Text/Tertiary', 'text-tertiary', 'text-text-tertiary', 'gray-400'],
    ['Text/White', 'text-white', 'text-text-white', 'white'],
  ]],
  ['Icon', [
    ['Icon/Primary', 'icon-primary', 'text-icon-primary', 'Text/Primary'],
    ['Icon/Secondary', 'icon-secondary', 'text-icon-secondary', 'Text/Secondary'],
    ['Icon/Tertiary', 'icon-tertiary', 'text-icon-tertiary', 'Text/Tertiary'],
    ['Icon/White', 'icon-white', 'text-icon-white', 'Text/White'],
  ]],
  ['Brand', [
    ['Brand/default', 'brand', 'bg-brand', 'purple-700'],
    ['Brand/pressed', 'brand-pressed', 'bg-brand-pressed', 'purple-800'],
    ['Brand/disabled', 'brand-disabled', 'bg-brand-disabled', 'purple-100'],
  ]],
  ['Border', [
    ['Border/default', 'border-default', 'border-border-default', 'gray-250'],
    ['Border/secondary', 'border-secondary', 'border-border-secondary', 'gray-300'],
    ['Border/active', 'border-active', 'border-border-active', 'purple-700'],
  ]],
  ['BG', [
    ['BG/white', 'bg-white', 'bg-bg-white'], ['BG/gray', 'bg-gray', 'bg-bg-gray'], ['BG/bluegray', 'bg-bluegray', 'bg-bg-bluegray'],
    ['BG/Red-Warning', 'bg-red-warning', 'bg-bg-red-warning'], ['BG/Green-Positive', 'bg-green-positive', 'bg-bg-green-positive'],
    ['BG/Orange-Noti', 'bg-orange-noti', 'bg-bg-orange-noti'], ['BG/Blue-Click', 'bg-blue-click', 'bg-bg-blue-click'], ['BG/Point-Pink', 'bg-point-pink', 'bg-bg-point-pink'],
  ]],
  ['System', [
    ['Red-Warning', 'red-warning', 'text-red-warning'], ['Green-Positive', 'green-positive', 'text-green-positive'],
    ['Orange-Noti', 'orange-noti', 'bg-orange-noti'], ['Point-Pink', 'point-pink', 'bg-point-pink'], ['Blue-Click', 'blue-click', 'text-blue-click'],
  ]],
  ['AD', [
    ['AD/Text', 'ad-text', 'text-ad-text', 'purple-700'], ['AD/BG-Line', 'ad-bg-line', 'border-ad-bg-line', 'purple-700'],
    ['AD/BG', 'ad-bg', 'bg-ad-bg', 'purple-50'], ['AD/Connect2', 'ad-connect2', 'text-ad-connect2'],
  ]],
];
const PRIM: [string, string[]][] = [
  ['Purple', ['50', '100', '200', '300', '400', '500', '600', '700', '800'].map((n) => 'purple-' + n)],
  ['Gray', ['white', ...['100', '150', '200', '250', '300', '350', '400', '450', '500', '550', '600', '650', '700', '750', '800', '850', '900'].map((n) => 'gray-' + n), 'black']],
  ['Yellow', ['yellow-100', 'yellow-200', 'yellow-300']],
  ['Grade (지수)', ['grade-normal', ...[1, 2, 3, 4, 5, 6, 7].map((n) => 'grade-semi-' + n), ...[1, 2, 3, 4, 5, 6, 7].map((n) => 'grade-opt-' + n)]],
];

function Hex({ token }: { token: string }) {
  return <span className="font-mono text-[11px] text-text-tertiary" ref={(el) => { if (el) el.textContent = getComputedStyle(el).getPropertyValue(`--color-${token}`).trim() || ''; }} />;
}

export const Colors: Story = {
  render: () => (
    <div className="grid max-w-[960px] gap-8 font-sans">
      <section>
        <h2 className="mb-3 text-web-h3">Semantic</h2>
        <p className="mb-4 text-web-b3 text-text-secondary">실제 화면에는 Semantic 토큰을 우선 사용합니다. 각 값은 아래 Primitive 팔레트를 참조합니다.</p>
        {SEMANTIC.map(([g, rows]) => (
          <div key={g} className="mb-5">
            <h3 className="mb-2 text-web-t2">{g}</h3>
            {g === 'Icon' && (
              <ul className="mb-3 list-disc space-y-1 pl-4 text-web-b3 text-text-secondary">
                <li><strong>기본</strong>: 옆 글자(<code>Text/*</code>)와 같은 단계의 <code>Icon/*</code>을 사용합니다. (예: 보조 글자 옆 → <code>Icon/Secondary</code>)</li>
                <li><strong>선택·활성</strong>: <code>Brand/default</code>(<code>text-brand</code>)를 사용합니다.</li>
                <li><strong>금지</strong>: <code>text-gray-700</code> 같은 기본 팔레트 값은 아이콘에 직접 쓰지 않습니다.</li>
              </ul>
            )}
            <table className="w-full border-collapse text-web-b3">
              <thead><tr className="text-left text-web-c1 text-text-tertiary"><th className="w-14 py-1" /><th>Figma 변수</th><th>CSS 변수</th><th>Tailwind 예</th><th>가리키는 값</th></tr></thead>
              <tbody>
                {rows.map(([f, t, c, n]) => (
                  <tr key={f} className="border-t border-border-default">
                    <td className="py-2"><span className="block size-9 rounded-8 ring-1 ring-black/10" style={{ background: css(t) }} /></td>
                    <td>{f}</td>
                    <td><code className="text-web-c1">--color-{t}</code></td>
                    <td><code className="text-web-c1">{c}</code></td>
                    <td className="text-web-c1 text-text-secondary">{n ?? ''} <Hex token={t} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>
      <section>
        <h2 className="mb-3 text-web-h3">Primitive</h2>
        {PRIM.map(([g, list]) => (
          <div key={g} className="mb-5">
            <h3 className="mb-2 text-web-t2">{g}</h3>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2">
              {list.map((t) => (
                <div key={t} className="overflow-hidden rounded-8 border border-border-default">
                  <div className="h-12" style={{ background: css(t) }} />
                  <div className="px-2 py-1.5 text-web-c1">{t}<br /><Hex token={t} /></div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  ),
};

const TYPE: [string, [string, string, string][]][] = [
  ['Web', [
    ['Web/Heading/H1_32', 'text-web-h1', '32 / 40 · Bold'], ['Web/Heading/H2_24', 'text-web-h2', '24 / 32 · Bold'], ['Web/Heading/H3_20', 'text-web-h3', '20 / 28 · Bold'],
    ['Web/Title/T1_18', 'text-web-t1', '18 / 26 · Bold'], ['Web/Title/T2_16', 'text-web-t2', '16 / 24 · Bold'], ['Web/Title/T3_14', 'text-web-t3', '14 / 20 · Bold'],
    ['Web/Body/B1_18', 'text-web-b1', '18 / 26 · Regular'], ['Web/Body/B2_16', 'text-web-b2', '16 / 24 · Regular'], ['Web/Body/B3_14', 'text-web-b3', '14 / 20 · Regular'],
    ['Web/Caption/C1_12', 'text-web-c1', '12 / 16 · Regular'], ['Web/Caption/C2_12', 'text-web-c2', '12 / 16 · Bold'],
  ]],
  ['Mobile', [
    ['Mobile/Heading/H1_24', 'text-mo-h1', '24 / 32 · Bold'], ['Mobile/Heading/H2_20', 'text-mo-h2', '20 / 28 · Bold'], ['Mobile/Heading/H3_18', 'text-mo-h3', '18 / 26 · Bold'],
    ['Mobile/Title/T1_16', 'text-mo-t1', '16 / 24 · Bold'], ['Mobile/Title/T2_14', 'text-mo-t2', '14 / 20 · Bold'],
    ['Mobile/Body/B1_16', 'text-mo-b1', '16 / 24 · Regular'], ['Mobile/Body/B2_14', 'text-mo-b2', '14 / 20 · Regular'],
    ['Mobile/Caption/C1_12', 'text-mo-c1', '12 / 16 · Regular'], ['Mobile/Caption/C2_12', 'text-mo-c2', '12 / 16 · Bold'], ['Mobile/Caption/C3_11', 'text-mo-c3', '11 / 14 · Regular'],
    ['Mobile/Caption/C4_10', 'text-mo-c4', '10 / 14 · SemiBold'],
  ]],
];

export const Typography: Story = {
  render: () => (
    <div className="grid max-w-[960px] gap-8 font-sans">
      <p className="text-web-b3 text-text-secondary">글꼴은 Pretendard를 사용하며, 클래스 하나로 크기·줄높이·굵기가 함께 적용됩니다.</p>
      {TYPE.map(([g, rows]) => (
        <section key={g}>
          <h2 className="mb-3 text-web-h3">{g}</h2>
          {rows.map(([f, c, spec]) => (
            <div key={f} className="grid grid-cols-[220px_1fr] items-baseline gap-4 border-t border-border-default py-3">
              <div className="text-web-c1 text-text-secondary">{f}<br /><code>{c}</code> · {spec}</div>
              <div className={c}>포포몬과 함께하는 체험단 Popomon 123</div>
            </div>
          ))}
        </section>
      ))}
    </div>
  ),
};

const SPACE = [2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 120];
const RADIUS: [string, string, string][] = [['radius-2', 'rounded-2', '2px'], ['radius-4', 'rounded-4', '4px'], ['radius-8', 'rounded-8', '8px'], ['radius-12', 'rounded-12', '12px'], ['radius-16', 'rounded-16', '16px'], ['radius-full', 'rounded-full', '999px']];

export const SpacingAndRadius: Story = {
  name: 'Spacing & Radius',
  render: () => (
    <div className="grid max-w-[960px] gap-8 font-sans">
      <section>
        <h2 className="mb-2 text-web-h3">Spacing</h2>
        <p className="mb-3 text-web-b3 text-text-secondary">Tailwind 기본 4px 스케일과 같습니다. Figma <code>space-N</code> = Tailwind <code>N÷4</code> (예: space-12 → <code>p-3</code>, space-20 → <code>gap-5</code>)</p>
        {SPACE.map((s) => (
          <div key={s} className="grid grid-cols-[120px_90px_1fr] items-center gap-3 border-t border-border-default py-1.5 text-web-c1">
            <span>Spacing/space-{s}</span>
            <code>{s / 4 === Math.floor(s / 4) ? `p-${s / 4}` : `p-${s / 4}`}</code>
            <i className="block h-3 rounded-2 bg-purple-300" style={{ width: s * 2 }} />
          </div>
        ))}
      </section>
      <section>
        <h2 className="mb-3 text-web-h3">Radius</h2>
        <div className="flex flex-wrap gap-4">
          {RADIUS.map(([n, c, v]) => (
            <div key={n} className="text-center text-web-c1">
              <div className={`mb-2 size-20 border-2 border-purple-400 bg-purple-50 ${c}`} />
              {n}<br /><code>{c}</code> · {v}
            </div>
          ))}
        </div>
      </section>
    </div>
  ),
};
