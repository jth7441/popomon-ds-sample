import { Children, type ReactNode } from 'react';
import { cn } from './cn';
import { bullets } from './figma';

/* 문서(Storybook) 전용. 실제 화면에는 쓰지 않습니다. */

/** 문서용 표. 위는 열 제목, 왼쪽은 행 제목입니다. 각 행의 첫 값이 행 제목이고, 열 제목이 필요 없으면 cols를 비웁니다. colWidth를 주면 칸 너비가 같아집니다. */
function DocTable({ cols, rows, colWidth, tight }: { cols?: ReactNode[]; rows: [ReactNode, ...ReactNode[]][]; colWidth?: number; tight?: boolean }) {
  const x = tight ? 'px-2' : 'px-4';
  return (
    <table className="text-b3 text-text-primary">
      {cols && (
        <thead>
          <tr>
            <td />
            {cols.map((c, i) => <th key={i} scope="col" style={{ width: colWidth }} className={cn(x, 'pb-3 text-center font-normal text-text-secondary')}>{c}</th>)}
          </tr>
        </thead>
      )}
      <tbody>
        {rows.map(([title, ...cells], r) => (
          <tr key={r} className={cn((cols || r > 0) && 'border-t border-border-default')}>
            <th scope="row" className="py-3 pr-6 text-left font-normal whitespace-nowrap text-text-secondary">{title}</th>
            {cells.map((c, i) => <td key={i} className={cn(x, 'py-3')}><div className="flex justify-center">{c}</div></td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** 문서용 목록. 카드를 한 줄에 perRow개씩 놓고, 좁으면 줄을 바꿉니다. full이면 너비를 꽉 채웁니다. */
function DocCards({ perRow, width = 104, full, children }: { perRow?: number; width?: number; full?: boolean; children: ReactNode }) {
  const n = perRow ?? Children.count(children);
  return (
    <div className="mx-auto grid max-w-full gap-2" style={{ width: full ? '100%' : n * (width + 8) - 8, gridTemplateColumns: `repeat(auto-fill, minmax(${width}px, 1fr))` }}>
      {children}
    </div>
  );
}

/** 그림 아래에 이름이 있는 카드 */
function DocCard({ name, stack, children }: { name: string; stack?: boolean; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-8 border border-border-default bg-bg-white px-1 py-3 text-text-primary">
      <div className={cn('flex flex-1 items-center justify-center gap-2', stack && 'flex-col')}>{children}</div>
      <span title={name} className="w-full truncate text-center text-c3 text-text-secondary">{name}</span>
    </div>
  );
}

/** 스토리 파일에서 `const { DocTable } = docs`로 꺼내 씁니다. 바로 import하면 'Show code'에 문서용 import가 섞여 나옵니다. */
export const docs = { DocTable, DocCards, DocCard };

/** 정해진 모양만 보여 주는 예시의 설정: 'Show code'에 나올 코드와 설명 */
export function docsOnly(code: string, story?: string) {
  return { controls: { disable: true }, docs: { source: { language: 'tsx' as const, code }, ...(story && { description: { story: story.startsWith('- ') ? story : bullets(story) } }) } };
}
