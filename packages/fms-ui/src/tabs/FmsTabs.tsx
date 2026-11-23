import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import type { ReactNode } from 'react';
import { FmsIconFrame, type FmsIconType } from '../icon-frame/FmsIconFrame';
import styles from './FmsTabs.module.css';

/** Figma Position — only Top and Left are in scope for product. */
export type FmsTabsPosition = 'top' | 'left';

/** Figma Size on Tab Item / Basic */
export type FmsTabsSize = 'default' | 'large' | 'small';

export type FmsTabItem = {
  key: string;
  /** Figma Text */
  label: string;
  /** Figma Icon */
  icon?: boolean;
  iconName?: string;
  iconType?: FmsIconType;
  /** Figma State=Disabled */
  disabled?: boolean;
  children?: ReactNode;
};

export type FmsTabsProps = Omit<
  TabsProps,
  'tabPosition' | 'size' | 'items' | 'children' | 'type'
> & {
  /**
   * Figma Position — `top` (default) or `left`. Bottom/right are not published for product.
   * @default 'top'
   */
  position?: FmsTabsPosition;
  /**
   * Figma Size
   * @default 'default'
   */
  size?: FmsTabsSize;
  items: FmsTabItem[];
  className?: string;
};

function antSize(size: FmsTabsSize): TabsProps['size'] {
  switch (size) {
    case 'large':
      return 'large';
    case 'small':
      return 'small';
    default:
      return 'middle';
  }
}

function renderLabel(item: FmsTabItem) {
  const showIcon = item.icon && item.iconName;
  return (
    <span className={styles.tabLabel}>
      {showIcon ? (
        <FmsIconFrame
          name={item.iconName}
          type={item.iconType ?? 'regular'}
          size={14}
          tone="inherit"
        />
      ) : null}
      <span>{item.label}</span>
    </span>
  );
}

function toAntItems(items: FmsTabItem[]): NonNullable<TabsProps['items']> {
  return items.map((item) => ({
    key: item.key,
    label: renderLabel(item),
    disabled: item.disabled,
    children: item.children,
  }));
}

/**
 * FMS Tabs — Ant Design line `Tabs` with Figma Tab Item styling (top / left only).
 */
export function FmsTabs({
  position = 'top',
  size = 'default',
  items,
  className,
  ...rest
}: FmsTabsProps) {
  return (
    <Tabs
      {...rest}
      type="line"
      tabPosition={position}
      size={antSize(size)}
      items={toAntItems(items)}
      className={[styles.fmsTabs, className].filter(Boolean).join(' ')}
    />
  );
}