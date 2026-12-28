const FILE = 'https://www.figma.com/design/OtkCUq96FpRdITBMpyib0L/Design-System';

/** 설명글을 문장마다 줄을 나누고 앞에 불렛을 붙입니다. */
export function bullets(text: string) {
  return text
    .split('\n')
    .flatMap((line) => line.replace(/^- /, '').split(/(?<=[가-힣)]\.)\s+/))
    .filter(Boolean)
    .map((sentence) => `- ${sentence}`)
    .join('\n');
}

/** Storybook docs 설명에 넣을 Figma 원본 링크 */
export function figmaDoc(text: string, nodeId: string) {
  const url = `${FILE}?node-id=${nodeId.replace(':', '-')}`;
  return `${bullets(text)}\n\nFigma 원본: [${nodeId}](${url})`;
}
