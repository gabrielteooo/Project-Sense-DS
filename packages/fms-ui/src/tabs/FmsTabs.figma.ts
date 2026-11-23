// url=https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=512-65398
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

const content = instance.getSlot('Tabs Content');
const firstChildren = content ? figma.code`, children: ${content}` : '';

export default {
  example: figma.code`
    <FmsTabs
      position="${position}"
      size="${size}"
      defaultActiveKey="1"
      items={[
        { key: '1', label: 'Tab 1'${firstChildren} },
        { key: '2', label: 'Tab 2' },
        { key: '3', label: 'Tab 3' },
      ]}
    />
  `,
  imports: ['import { FmsTabs } from "@fms/ui"'],
  id: 'fms-tabs',
  metadata: { nestable: false },
};
