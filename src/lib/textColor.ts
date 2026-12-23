/** 크기·정렬이 아니라 색을 정하는 `text-*` 클래스가 있는지. 예: `text-primary` → true, `text-web-b2` → false */
export function hasTextColor(className?: string) {
  return /(?:^|\s)text-(?!(?:web|mo)-|\[\d|(?:left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)(?:\s|$))\S/.test(className ?? '');
}
