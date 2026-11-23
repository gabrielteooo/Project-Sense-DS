// url=https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=398-11741
// source=packages/fms-ui/src/avatar/FmsAvatar.tsx
// component=FmsAvatar
import figma from 'figma';

const instance = figma.selectedInstance;

const type = instance.getEnum('Type', {
  Icon: 'icon',
  Image: 'image',
  Text: 'text',
});

const size = instance.getEnum('Size', {
  Custom: 'large',
  Default: 'default',
  Large: 'large',
  Small: 'small',
});

const shape = instance.getEnum('Shape', {
  Circle: 'circle',
  Square: 'square',
});

const badge = instance.getBoolean('Badge');
const label = instance.getString('Text');

const shared = figma.code`
  size="${size}"
  shape="${shape}"
  ${badge ? 'badge' : ''}
`;

let example;
if (type === 'image') {
  example = figma.code`<FmsAvatar ${shared} src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=128&h=128&fit=crop&crop=face" alt="User" />`;
} else if (type === 'icon') {
  const iconFrame = instance.getInstanceSwap('Icon');
  let iconName = 'user';
  if (iconFrame && iconFrame.type === 'INSTANCE') {
    const iconText = iconFrame.findText('icon', { traverseInstances: true });
    if (iconText && iconText.type !== 'ERROR' && 'textContent' in iconText) {
      const name = iconText.textContent.trim();
      if (name) iconName = name;
    }
  }
  example = figma.code`<FmsAvatar ${shared} iconName="${iconName}" iconType="regular" />`;
} else {
  const text = label?.trim() || 'Avat';
  example = figma.code`<FmsAvatar ${shared}>${text}</FmsAvatar>`;
}

export default {
  example,
  imports: ['import { FmsAvatar } from "@fms/ui"'],
  id: 'fms-avatar',
  metadata: { nestable: true },
};