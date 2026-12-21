import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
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
          'Foundations', ['Tokens', 'Icons'],
          'Components',
          [
            'Icons & Touch Area', 'Buttons', 'Textfields', 'Dropdown', 'Selections', 'Calendar', 'Chips & Badges',
            'Category', 'Status', 'Item', 'Tabs', 'Top Navigation', 'Bottom Navigation', 'Popup', 'Sheets', 'Toast',
            'Tooltip', 'Notification', 'Loader', 'Footer', 'UI Components (MO)',
          ],
        ],
      },
    },
  },
  initialGlobals: { backgrounds: { value: 'white' } },
  tags: ['autodocs'],
};
export default preview;
