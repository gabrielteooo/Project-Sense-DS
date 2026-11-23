import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { FmsButton, FmsHeaderBar } from '@fms/ui';
import type { FmsHeaderBarType } from './FmsHeaderBar';

type HeaderStoryArgs = {
  type: FmsHeaderBarType;
  showTopRow: boolean;
  showBreadcrumbs: boolean;
  showPageTitle: boolean;
  showDataLastRetrieved: boolean;
  showCollapsibleButton: boolean;
  title: string;
  subtitle: string;
  lastRetrievedAt: string;
  avatarInitials: string;
  showViewInQlik: boolean;
};

const FIGMA_TABS = [
  { key: '1', label: 'Tab title' },
  { key: '2', label: 'Tab title' },
  { key: '3', label: 'Tab title' },
  { key: '4', label: 'Tab title' },
  { key: '5', label: 'Tab title' },
  { key: '6', label: 'Tab title' },
];

const meta = {
  title: 'Components/Global header',
  tags: ['!autodocs'],
  args: {
    type: 'default',
    showTopRow: true,
    showBreadcrumbs: true,
    showPageTitle: true,
    showDataLastRetrieved: true,
    showCollapsibleButton: true,
    title: 'Current page title',
    subtitle: 'Subtitle',
    lastRetrievedAt: '01 Oct 2024, 09:15 SGT',
    avatarInitials: 'JD',
    showViewInQlik: true,
  },
  argTypes: {
    type: { control: 'select', options: ['default', 'tabs'] },
    showTopRow: { control: 'boolean' },
    showBreadcrumbs: { control: 'boolean' },
    showPageTitle: { control: 'boolean' },
    showDataLastRetrieved: { control: 'boolean' },
    showCollapsibleButton: { control: 'boolean' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    lastRetrievedAt: { control: 'text' },
    avatarInitials: { control: 'text' },
    showViewInQlik: { control: 'boolean' },
  },
  parameters: {
    layout: 'fullscreen',
    controls: {
      include: [
        'type',
        'showTopRow',
        'showBreadcrumbs',
        'showPageTitle',
        'showDataLastRetrieved',
        'showCollapsibleButton',
        'title',
        'subtitle',
        'lastRetrievedAt',
        'avatarInitials',
        'showViewInQlik',
      ],
    },
    docs: {
      source: { type: 'code' },
    },
  },
} satisfies Meta<HeaderStoryArgs>;

export default meta;

type Story = StoryObj<HeaderStoryArgs>;

function viewInQlik(show: boolean) {
  return show ? (
    <FmsButton variant="secondary" size="small">
      View in Qlik
    </FmsButton>
  ) : null;
}

export const Playground: Story = {
  render: (args) => (
    <FmsHeaderBar
      type={args.type}
      showTopRow={args.showTopRow}
      showBreadcrumbs={args.showBreadcrumbs}
      showPageTitle={args.showPageTitle}
      showDataLastRetrieved={args.showDataLastRetrieved}
      showCollapsibleButton={args.showCollapsibleButton}
      title={args.title}
      subtitle={args.subtitle}
      lastRetrievedAt={args.lastRetrievedAt}
      avatarInitials={args.avatarInitials}
      actions={viewInQlik(args.showViewInQlik)}
      tabItems={args.type === 'tabs' ? FIGMA_TABS : undefined}
      defaultActiveTabKey="1"
    />
  ),
};

export const FigmaDefault: Story = {
  name: 'Figma Type=Default',
  parameters: { controls: { disable: true } },
  render: () => (
    <FmsHeaderBar
      type="default"
      title="Current page title"
      subtitle="Subtitle"
      lastRetrievedAt="01 Oct 2024, 09:15 SGT"
      avatarInitials="JD"
      actions={
        <FmsButton variant="secondary" size="small">
          View in Qlik
        </FmsButton>
      }
    />
  ),
};

export const FigmaTabs: Story = {
  name: 'Figma Type=Tabs',
  parameters: { controls: { disable: true } },
  render: () => (
    <FmsHeaderBar
      type="tabs"
      title="Current page title"
      lastRetrievedAt="01 Oct 2024, 09:15 SGT"
      avatarInitials="JD"
      actions={
        <FmsButton variant="secondary" size="small">
          View in Qlik
        </FmsButton>
      }
      tabItems={FIGMA_TABS}
      defaultActiveTabKey="1"
    />
  ),
};

export const SectionSwitcher: Story = {
  name: 'Section switcher',
  parameters: { controls: { disable: true } },
  render: function SectionSwitcherStory() {
    const [tab, setTab] = useState('overview');
    const [collapsed, setCollapsed] = useState(false);
    const [notice, setNotice] = useState('Use breadcrumbs, utilities, collapse, and tabs.');

    return (
      <div>
        <FmsHeaderBar
          type="tabs"
          title="Facilities overview"
          lastRetrievedAt="01 Oct 2024, 09:15 SGT"
          avatarInitials="JD"
          breadcrumbItems={[
            { label: 'Home', href: '#', icon: true, iconName: 'home', onClick: () => setNotice('Home') },
            { label: 'Facilities', href: '#', onClick: () => setNotice('Facilities') },
            { label: 'Overview', current: true },
          ]}
          actions={
            <FmsButton variant="secondary" size="small" onClick={() => setNotice('Opened Qlik')}>
              View in Qlik
            </FmsButton>
          }
          showCollapsibleButton
          onCollapseFilters={() => {
            const next = !collapsed;
            setCollapsed(next);
            setNotice(next ? 'Filters collapsed' : 'Filters expanded');
          }}
          collapseFiltersLabel={collapsed ? 'Expand filters' : 'Collapse filters'}
          onNotificationsClick={() => setNotice('Notifications')}
          onHelpClick={() => setNotice('Help centre')}
          onAvatarClick={() => setNotice('Account')}
          tabItems={[
            { key: 'overview', label: 'Overview' },
            { key: 'assets', label: 'Assets' },
            { key: 'work-orders', label: 'Work orders' },
            { key: 'reports', label: 'Reports' },
          ]}
          activeTabKey={tab}
          onTabChange={setTab}
        />
        <div style={{ padding: 24, fontSize: 14, lineHeight: '22px', color: 'rgba(0, 0, 0, 0.65)' }}>
          <p style={{ margin: '0 0 8px' }}>
            Active section: <strong>{tab}</strong>
            {collapsed ? ' · filters collapsed' : ''}
          </p>
          <p style={{ margin: 0 }}>{notice}</p>
        </div>
      </div>
    );
  },
};
