/** 크기·정렬이 아니라 색을 정하는 `text-*` 클래스가 있는지. 예: `text-brand` → true, `text-b3` → false */
export function hasTextColor(className?: string) {
  return /(?:^|\s)text-(?!\[\d|(?:[htb][1-3]|c[1-4]|left|center|right|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip)(?:\s|$))\S/.test(className ?? '');
}
