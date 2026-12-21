const FILE = 'https://www.figma.com/design/OtkCUq96FpRdITBMpyib0L/Design-System';

/** Storybook docs 설명에 넣을 Figma 원본 링크 */
export function figmaDoc(text: string, nodeId: string) {
  const url = `${FILE}?node-id=${nodeId.replace(':', '-')}`;
  return `${text}\n\nFigma 원본: [${nodeId}](${url})`;
}
