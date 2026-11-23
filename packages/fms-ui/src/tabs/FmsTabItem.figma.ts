// url=https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=412-12091
// source=packages/fms-ui/src/tabs/FmsTabs.tsx
// component=FmsTabs
import figma from 'figma';

const instance = figma.selectedInstance;

const position = instance.getEnum('Position', {
  Top: 'top',
  Bottom: 'top',
  Left: 'left',
  Right: 'top',
});

const size = instance.getEnum('Size', {
  Default: 'default',
  Large: 'large',
  Small: 'small',
});

const state = instance.getEnum('State', {
  Active: 'active',
  Default: 'default',
  Disabled: 'disabled',
});

const label = instance.getString('Text') || 'Tab title';
const hasIcon = instance.getBoolean('Icon');

let iconName = 'envelope';
if (hasIcon) {
  const iconFrame = instance.findInstance('icon frame', { traverseInstances: true });
  if (iconFrame && iconFrame.type === 'INSTANCE') {
    const name = iconFrame.getString('Icon name');
    if (name?.trim()) iconName = name.trim();
  }
}

const iconProp = hasIcon ? figma.code` icon: true, iconName: "${iconName}",` : '';
const disabledProp = state === 'disabled' ? figma.code` disabled: true,` : '';
const activeProp = state === 'active' ? figma.code` defaultActiveKey="1"` : '';

export default {
  example: figma.code`
    <FmsTabs
      position="${position}"
      size="${size}"${activeProp}
      items={[
        {
          key: '1',
          label: '${label}',${iconProp}${disabledProp}
        },
      ]}
    />
  `,
  imports: ['import { FmsTabs } from "@fms/ui"'],
  id: 'fms-tab-item',
  metadata: { nestable: true },
};
