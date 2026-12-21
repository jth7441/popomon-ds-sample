import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';
import { storyOrder } from './sort.ts';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(ts|tsx)'],
  addons: [
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
  ],
  framework: { name: '@storybook/react-vite', options: {} },
  staticDirs: ['../public'],
  storySorts: [{ order: storyOrder }],
  // Storybook 자체 안내는 끕니다: 새 버전 소개(What's new) 알림, 사이드바 "Get started" 체크리스트, 메뉴의 Guide 탭
  core: { disableWhatsNewNotifications: true },
  features: { sidebarOnboardingChecklist: false, menuOnboardingChecklist: false },
};
export default config;
