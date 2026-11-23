import type { Meta, StoryObj } from '@storybook/react';
import { FmsAvatar } from '@fms/ui';

const SAMPLE_PORTRAIT =
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face';

type PlaygroundArgs = {
  contentMode?: 'text' | 'icon' | 'image';
  label?: string;
};

const meta = {
  title: 'Components/Avatar',
  component: FmsAvatar,
  args: {
    size: 'default',
    shape: 'circle',
    badge: false,
    iconName: 'user',
    iconType: 'regular',
  },
  argTypes: {
    size: { control: 'select', options: ['small', 'default', 'large'] },
    shape: { control: 'select', options: ['circle', 'square'] },
    badge: { control: 'boolean' },
    iconName: { control: 'text' },
    iconType: { control: 'select', options: ['solid', 'regular', 'brand'] },
    contentMode: {
      control: 'select',
      options: ['text', 'icon', 'image'],
      description: 'Figma Type',
    },
    label: {
      control: 'text',
      description: 'Text avatar initials (Type=Text)',
    },
    src: { control: false, table: { disable: true } },
    children: { control: false, table: { disable: true } },
  } as Meta<typeof FmsAvatar>['argTypes'],
} satisfies Meta<typeof FmsAvatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => {
    const { contentMode = 'text', label = 'Avat', iconName, iconType, badge, size, shape, ...rest } =
      args as typeof args & PlaygroundArgs;

    if (contentMode === 'image') {
      return <FmsAvatar {...rest} size={size} shape={shape} badge={badge} src={SAMPLE_PORTRAIT} alt="User" />;
    }
    if (contentMode === 'icon') {
      return (
        <FmsAvatar
          {...rest}
          size={size}
          shape={shape}
          badge={badge}
          iconName={iconName || 'user'}
          iconType={iconType}
        />
      );
    }
    return (
      <FmsAvatar {...rest} size={size} shape={shape} badge={badge}>
        {label}
      </FmsAvatar>
    );
  },
};

/** Key variants from Figma set `398:11741` (circle column). */
export const FigmaCircleSizes: Story = {
  name: 'Figma circle sizes',
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-end' }}>
      <FmsAvatar size="large">Avatar</FmsAvatar>
      <FmsAvatar size="default">Avat</FmsAvatar>
      <FmsAvatar size="small">A</FmsAvatar>
      <FmsAvatar size="default" iconName="user" />
      <FmsAvatar size="default" src={SAMPLE_PORTRAIT} alt="Portrait" />
    </div>
  ),
};

export const HeaderProfile: Story = {
  name: 'Header profile',
  render: () => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '12px 16px',
        border: '1px solid #D9D9D9',
        borderRadius: 8,
        maxWidth: 280,
      }}
    >
      <FmsAvatar size="default" badge>
        MK
      </FmsAvatar>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: 'rgba(0,0,0,0.88)' }}>Morgan Kim</div>
        <div style={{ fontSize: 12, color: 'rgba(0,0,0,0.55)' }}>Administrator</div>
      </div>
    </div>
  ),
};