import { Controls, Description, Primary, Stories, Subtitle, Title } from '@storybook/addon-docs/blocks';

/** 문서 페이지 구성. 맨 위 예시가 아래 목록에 한 번 더 나오지 않게 합니다. */
export function DocsPage() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description of="meta" />
      <Primary />
      <Controls />
      <Stories title="예시" includePrimary={false} />
    </>
  );
}
