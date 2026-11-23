import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { FmsTabs } from './FmsTabs';
import type { FmsTabItem, FmsTabsPosition, FmsTabsSize } from './FmsTabs';

type TabsStoryArgs = {
  position: FmsTabsPosition;
  size: FmsTabsSize;
  defaultActiveKey: string;
  tabCount: number;
  showTabIcon: boolean;
};

function playgroundItems(tabCount: number, showTabIcon: boolean): FmsTabItem[] {
  return Array.from({ length: tabCount }, (_, i) => {
    const key = String(i + 1);
    return {
      key,
      label: i === 0 ? 'Tab title' : `Tab ${key}`,
      icon: showTabIcon && i === 1,
      iconName: 'envelope',
      disabled: i === tabCount - 1 && tabCount > 3,
      children: (
        <div style={{ padding: '16px 0' }}>
          Content for <strong>{key}</strong>. Keyboard: arrow keys move focus; activation selects tab.
        </div>
      ),
    };
  });
}

function Panel({ name }: { name: string }) {
  return (
    <p style={{ margin: 0, padding: 16, color: 'rgba(0, 0, 0, 0.65)', fontSize: 14 }}>{name}</p>
  );
}

const meta = {
  title: 'Components/Tabs',
  tags: ['!autodocs'],
  args: {
    position: 'top',
    size: 'default',
    defaultActiveKey: '1',
    tabCount: 4,
    showTabIcon: true,
  },
  argTypes: {
    position: { control: 'select', options: ['top', 'left'] },
    size: { control: 'select', options: ['default', 'large', 'small'] },
    defaultActiveKey: { control: 'text' },
    tabCount: { control: { type: 'number', min: 2, max: 6 } },
    showTabIcon: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: ['position', 'size', 'defaultActiveKey', 'tabCount', 'showTabIcon'],
    },
    // Addon-docs jsxDecorator pretty-prints `items` (React nodes inside). That recurses
    // forever on React 19 elements; use story source instead of live JSX capture.
    docs: {
      source: { type: 'code' },
    },
  },
} satisfies Meta<TabsStoryArgs>;

export default meta;

type Story = StoryObj<TabsStoryArgs>;

export const Playground: Story = {
  render: ({ position, size, defaultActiveKey, tabCount, showTabIcon }) => (
    <FmsTabs
      position={position}
      size={size}
      defaultActiveKey={defaultActiveKey}
      items={playgroundItems(tabCount, showTabIcon)}
    />
  ),
};

export const FigmaTopDefault: Story = {
  name: 'Figma top default',
  parameters: { controls: { disable: true } },
  render: () => (
    <FmsTabs
      position="top"
      size="default"
      defaultActiveKey="1"
      items={[
        { key: '1', label: 'Tab title', children: <Panel name="Active tab content" /> },
        { key: '2', label: 'Tab title', children: <Panel name="Second tab" /> },
        { key: '3', label: 'Tab title', children: <Panel name="Third tab" /> },
      ]}
    />
  ),
};

export const SectionSwitcher: Story = {
  name: 'Section switcher',
  parameters: { controls: { disable: true } },
  render: function SectionSwitcherStory() {
    const [activeKey, setActiveKey] = useState('users');
    const items: FmsTabItem[] = [
      {
        key: 'users',
        label: 'Users',
        icon: true,
        iconName: 'users',
        children: <Panel name="User list table would render here." />,
      },
      {
        key: 'roles',
        label: 'Roles',
        children: <Panel name="Role management content." />,
      },
      {
        key: 'audit',
        label: 'Audit log',
        children: <Panel name="Audit log content." />,
      },
    ];
    return (
      <div style={{ maxWidth: 720 }}>
        <FmsTabs items={items} activeKey={activeKey} onChange={setActiveKey} />
      </div>
    );
  },
};

export const LeftNavigation: Story = {
  name: 'Left navigation',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', minHeight: 220 }}>
      <FmsTabs
        position="left"
        size="default"
        defaultActiveKey="general"
        items={[
          {
            key: 'general',
            label: 'General',
            children: <Panel name="General settings form." />,
          },
          {
            key: 'notifications',
            label: 'Notifications',
            icon: true,
            iconName: 'bell',
            children: <Panel name="Notification preferences." />,
          },
          {
            key: 'security',
            label: 'Security',
            children: <Panel name="Security options." />,
          },
        ]}
      />
    </div>
  ),
};
