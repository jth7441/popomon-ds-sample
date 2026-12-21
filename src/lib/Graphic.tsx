import type { HTMLAttributes } from 'react';

/**
 * Figma에서 추출한 그래픽(로고·채널 아이콘·카테고리 아이콘 등).
 * 파일 위치: src/assets/graphics/<폴더>/<이름>.svg
 * 단색 그래픽은 currentColor를 써서 글자색으로 색을 바꿀 수 있습니다.
 */
const files = import.meta.glob('../assets/graphics/**/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const graphics: Record<string, string> = {};
for (const [path, svg] of Object.entries(files)) {
  graphics[path.replace('../assets/graphics/', '').replace(/\.svg$/, '')] = svg;
}

export const graphicNames = Object.keys(graphics).sort();

export interface GraphicProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** 'sns/Instagram' 처럼 폴더/이름 */
  name: string;
  /** 너비(px). 높이는 원본 비율을 따릅니다. 비우면 원본 크기 */
  width?: number;
  height?: number;
  /** 대체 텍스트. 없으면 장식용으로 숨김 */
  label?: string;
}

export function Graphic({ name, width, height, label, style, ...rest }: GraphicProps) {
  let svg = graphics[name];
  if (!svg) return null;
  const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const w0 = m ? +m[1] : 24;
  const h0 = m ? +m[2] : 24;
  const w = width ?? (height ? (height * w0) / h0 : w0);
  const h = height ?? (width ? (width * h0) / w0 : h0);
  svg = svg.replace(/ width="[\d.]+" height="[\d.]+"/, ` width="${w}" height="${h}"`);
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ display: 'inline-flex', width: w, height: h, flex: 'none', ...style }}
      {...rest}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
