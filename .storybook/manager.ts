import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

// 사이드바 왼쪽 위 로고. 파일은 public/popomon-logo.svg (src/assets/graphics/brand 와 같은 파일)
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Popomon UI',
    brandImage: './popomon-logo.svg',
    brandUrl: './',
    brandTarget: '_self',
  }),
});
