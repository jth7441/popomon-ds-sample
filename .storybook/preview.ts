import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';
import { DocsPage } from './DocsPage';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    docs: { page: DocsPage },
    controls: { expanded: true, sort: 'requiredFirst' },
    backgrounds: {
      options: {
        white: { name: 'White', value: '#ffffff' },
        gray: { name: 'BG/gray', value: '#f5f5f5' },
        dark: { name: 'Dark', value: '#2a2a2a' },
      },
    },
    options: {
      storySort: {
        order: [
          '소개',
          'Foundations', ['Tokens', 'Icons & Touch Area'],
          'Components',
          [
            'Buttons', 'Textfields', 'Dropdown', 'Selections', 'Calendar', 'Chips & Badges',
            'Category', 'Status', 'Item', 'Tabs', 'Top Navigation', 'Bottom Navigation', 'Popup', 'Sheets', 'Toast',
            'Tooltip', 'Notification', 'Loader', 'Footer',
          ],
        ],
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'white' } },
  tags: ['autodocs'],
};
export default preview;
