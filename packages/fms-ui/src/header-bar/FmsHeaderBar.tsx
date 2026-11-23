import { Typography } from 'antd';
import type { MouseEventHandler, ReactNode } from 'react';
import { FmsAvatar } from '../avatar/FmsAvatar';
import { FmsBreadcrumbs, type FmsBreadcrumbItem } from '../breadcrumbs/FmsBreadcrumbs';
import { FmsButton } from '../button/FmsButton';
import { FmsIconFrame } from '../icon-frame/FmsIconFrame';
import { FmsTabs, type FmsTabItem } from '../tabs/FmsTabs';
import styles from './FmsHeaderBar.module.css';

/** Figma Type on Global header — Search is out of scope until `FmsInput` ships. */
export type FmsHeaderBarType = 'default' | 'tabs';

export type FmsHeaderBarProps = {
  /**
   * Figma Type — `default` (page header) or `tabs` (page header + tab list).
   * @default 'default'
   */
  type?: FmsHeaderBarType;
  /** Figma Show Top Row — breadcrumbs + utility icons + avatar. @default true */
  showTopRow?: boolean;
  /** Figma Show Breadcrumbs. @default true */
  showBreadcrumbs?: boolean;
  /** Figma Show Page Title (H3 + optional subtitle). @default true */
  showPageTitle?: boolean;
  /** Figma Show Data Last Retrieved. @default true */
  showDataLastRetrieved?: boolean;
  /**
   * Figma Show Collapsible Button (Hide filters).
   * When shown, use `onCollapseFilters` to toggle the filter block on the page below this header.
   * @default true
   */
  showCollapsibleButton?: boolean;
  breadcrumbItems?: FmsBreadcrumbItem[];
  /** Figma Header Title — Heading/3 */
  title?: ReactNode;
  /** Figma subtitle — Type=Default only in the spec; omitted when unset */
  subtitle?: ReactNode;
  /** Prefix before the timestamp. @default 'Data last retrieved on' */
  lastRetrievedPrefix?: string;
  /** Figma timestamp value, e.g. `01 Oct 2024, 09:15 SGT` */
  lastRetrievedAt?: ReactNode;
  /** Extra actions to the left of the collapse control (Figma “View in Qlik”). */
  actions?: ReactNode;
  /** Toggle filter UI rendered below the header (not inside `FmsHeaderBar`). */
  onCollapseFilters?: MouseEventHandler<HTMLElement>;
  /** `aria-label` for the collapse control — e.g. `Collapse filters` / `Expand filters`. */
  collapseFiltersLabel?: string;
  onNotificationsClick?: MouseEventHandler<HTMLButtonElement>;
  notificationsLabel?: string;
  onHelpClick?: MouseEventHandler<HTMLButtonElement>;
  helpLabel?: string;
  /** Initials when `avatar` is omitted (Figma Type=Text). Renders `FmsAvatar` `size="default"` (32px). */
  avatarInitials?: string;
  /** Replace the default text avatar. */
  avatar?: ReactNode;
  onAvatarClick?: MouseEventHandler<HTMLButtonElement>;
  avatarLabel?: string;
  /** Figma Type=Tabs — labels only; put pane `children` on the page, not here. */
  tabItems?: FmsTabItem[];
  activeTabKey?: string;
  defaultActiveTabKey?: string;
  onTabChange?: (key: string) => void;
  className?: string;
};

const DEFAULT_BREADCRUMBS: FmsBreadcrumbItem[] = [
  { label: 'Home', href: '#', icon: true, iconName: 'home' },
  { label: 'Breadcrumb Link', href: '#' },
  { label: 'Breadcrumb Link', href: '#' },
  { label: 'Breadcrumb Link', current: true },
];

/**
 * FMS Global header — composed page header (not Ant `Layout.Header`).
 * Uses approved `FmsBreadcrumbs`, `FmsIconFrame`, `FmsAvatar`, `FmsButton`, `FmsTabs`.
 */
export function FmsHeaderBar({
  type = 'default',
  showTopRow = true,
  showBreadcrumbs = true,
  showPageTitle = true,
  showDataLastRetrieved = true,
  showCollapsibleButton = true,
  breadcrumbItems = DEFAULT_BREADCRUMBS,
  title,
  subtitle,
  lastRetrievedPrefix = 'Data last retrieved on',
  lastRetrievedAt,
  actions,
  onCollapseFilters,
  collapseFiltersLabel = 'Collapse filters',
  onNotificationsClick,
  notificationsLabel = 'Notifications',
  onHelpClick,
  helpLabel = 'Help centre',
  avatarInitials = 'JD',
  avatar,
  onAvatarClick,
  avatarLabel = 'Account',
  tabItems,
  activeTabKey,
  defaultActiveTabKey,
  onTabChange,
  className,
}: FmsHeaderBarProps) {
  const isTabs = type === 'tabs';
  const showTabs = isTabs && tabItems != null && tabItems.length > 0;
  const showTrailing =
    (showDataLastRetrieved && lastRetrievedAt != null && lastRetrievedAt !== '') ||
    actions != null ||
    showCollapsibleButton;
  const showTitleRow = showPageTitle || showTrailing;

  const resolvedAvatar = avatar ?? (
    <FmsAvatar size="default" shape="circle">
      {avatarInitials}
    </FmsAvatar>
  );

  return (
    <header
      className={[styles.root, isTabs ? styles.rootTabs : '', className].filter(Boolean).join(' ')}
    >
      {showTopRow ? (
        <div className={styles.topRow}>
          {showBreadcrumbs && breadcrumbItems.length > 0 ? (
            <FmsBreadcrumbs items={breadcrumbItems} />
          ) : (
            <span />
          )}
          <div className={styles.utilities}>
            <button
              type="button"
              className={styles.utilityButton}
              aria-label={notificationsLabel}
              onClick={onNotificationsClick}
            >
              <FmsIconFrame name="bell" type="solid" size={16} tone="inherit" />
            </button>
            <button
              type="button"
              className={styles.utilityButton}
              aria-label={helpLabel}
              onClick={onHelpClick}
            >
              <FmsIconFrame name="question-circle" type="solid" size={16} tone="inherit" />
            </button>
            {onAvatarClick ? (
              <button
                type="button"
                className={styles.avatarButton}
                aria-label={avatarLabel}
                onClick={onAvatarClick}
              >
                {resolvedAvatar}
              </button>
            ) : (
              resolvedAvatar
            )}
          </div>
        </div>
      ) : null}

      {showTitleRow ? (
        <div className={styles.titleRow}>
          {showPageTitle && title != null && title !== '' ? (
            <div className={styles.titles}>
              <Typography.Title level={3} className={styles.title}>
                {title}
              </Typography.Title>
              {!isTabs && subtitle != null && subtitle !== '' ? (
                <p className={styles.subtitle}>{subtitle}</p>
              ) : null}
            </div>
          ) : (
            <span />
          )}
          {showTrailing ? (
            <div className={styles.trailing}>
              <div className={styles.trailingInner}>
                {showDataLastRetrieved && lastRetrievedAt != null && lastRetrievedAt !== '' ? (
                  <p className={styles.timestamp}>
                    <span>{lastRetrievedPrefix}</span>
                    {` `}
                    <span className={styles.timestampValue}>{lastRetrievedAt}</span>
                  </p>
                ) : null}
                <div className={styles.actions}>
                  {actions}
                  {showCollapsibleButton ? (
                    <FmsButton
                      variant="secondary"
                      size="small"
                      iconOnly
                      iconClass="fa-regular fa-chevrons-up"
                      aria-label={collapseFiltersLabel}
                      onClick={onCollapseFilters}
                    />
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {showTabs ? (
        <FmsTabs
          className={styles.tabs}
          items={tabItems}
          activeKey={activeTabKey}
          defaultActiveKey={defaultActiveTabKey}
          onChange={onTabChange}
        />
      ) : null}
    </header>
  );
}
