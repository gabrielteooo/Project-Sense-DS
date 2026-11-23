import { Avatar } from 'antd';
import type { AvatarProps } from 'antd';
import type { ReactNode } from 'react';
import { FmsBadge } from '../badge/FmsBadge';
import { FmsIconFrame, type FmsIconFrameSize, type FmsIconType } from '../icon-frame/FmsIconFrame';
import styles from './FmsAvatar.module.css';

/** Figma Size — small / default / large (24 / 32 / 40). Size=Custom is not published. */
export type FmsAvatarSize = 'small' | 'default' | 'large';

/** Figma Shape — circle is the product default. */
export type FmsAvatarShape = 'circle' | 'square';

export type FmsAvatarProps = Omit<AvatarProps, 'size' | 'shape' | 'icon'> & {
  /**
   * Figma Size — `small` 24, `default` 32, `large` 40.
   * @default 'default'
   */
  size?: FmsAvatarSize;
  /**
   * Figma Shape
   * @default 'circle'
   */
  shape?: FmsAvatarShape;
  /** Figma Type=Icon — Font Awesome glyph via `FmsIconFrame`. */
  iconName?: string;
  iconType?: FmsIconType;
  /** Figma Badge — dot indicator (default colour). */
  badge?: boolean;
  /** Image URL (Figma Type=Image). */
  src?: string;
  /** Text / initials (Figma Type=Text, `Text` prop). */
  children?: ReactNode;
  className?: string;
};

const ANT_SIZE: Record<FmsAvatarSize, AvatarProps['size']> = {
  small: 'small',
  default: 'default',
  large: 'large',
};

const ICON_SIZE: Record<FmsAvatarSize, FmsIconFrameSize> = {
  small: 12,
  default: 14,
  large: 16,
};

function contentKind(props: Pick<FmsAvatarProps, 'src' | 'iconName' | 'children'>) {
  if (props.src) return 'image';
  if (props.iconName) return 'icon';
  if (props.children != null && String(props.children).length > 0) return 'text';
  return 'empty';
}

/**
 * FMS Avatar — Ant Design `Avatar` with Figma sizes, text-on-primary styling, and optional status dot.
 */
export function FmsAvatar({
  size = 'default',
  shape = 'circle',
  iconName,
  iconType = 'regular',
  badge = false,
  src,
  children,
  className,
  alt,
  ...rest
}: FmsAvatarProps) {
  const kind = contentKind({ src, iconName, children });

  const icon =
    kind === 'icon' && iconName ? (
      <FmsIconFrame name={iconName} type={iconType} size={ICON_SIZE[size]} tone="inherit" />
    ) : undefined;

  const toneClass =
    kind === 'text'
      ? styles.fmsAvatarText
      : kind === 'icon'
        ? styles.fmsAvatarIcon
        : styles.fmsAvatarImage;

  const avatar = (
    <Avatar
      {...rest}
      size={ANT_SIZE[size]}
      shape={shape}
      src={src}
      icon={icon}
      alt={alt}
      className={[styles.fmsAvatar, toneClass, className].filter(Boolean).join(' ')}
    >
      {kind === 'text' ? children : undefined}
    </Avatar>
  );

  if (!badge) {
    return avatar;
  }

  return (
    <FmsBadge dot size="small" colorVariant="default" className={styles.fmsAvatarBadgeWrap}>
      {avatar}
    </FmsBadge>
  );
}