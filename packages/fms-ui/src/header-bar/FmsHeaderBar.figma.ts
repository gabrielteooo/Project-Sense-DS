// url=https://www.figma.com/design/eQ5MZ0P3yMk6SMjGtfBbmS/Project-Sense-Master-Design-System?node-id=700-84831
// source=packages/fms-ui/src/header-bar/FmsHeaderBar.tsx
// component=FmsHeaderBar
import figma from 'figma';

const instance = figma.selectedInstance;

const type = instance.getEnum('Type', {
  Default: 'default',
  Tabs: 'tabs',
  Search: 'default',
});

const showTopRow = instance.getBoolean('Show Top Row');
const showBreadcrumbs = instance.getBoolean('Show Breadcrumbs');
const showPageTitle = instance.getBoolean('Show Page Title');
const showDataLastRetrieved = instance.getBoolean('Show Data Last Retrieved');
const showCollapsibleButton = instance.getBoolean('Show Collapsible Button');

const titleNode = instance.findText('Current page title', { traverseInstances: true });
let title = 'Current page title';
if (titleNode && titleNode.type !== 'ERROR' && 'textContent' in titleNode) {
  const text = titleNode.textContent.trim();
  if (text) title = text;
}

const subtitleNode = instance.findText('Subtitle', { traverseInstances: true });
let subtitle = 'Subtitle';
if (subtitleNode && subtitleNode.type !== 'ERROR' && 'textContent' in subtitleNode) {
  const text = subtitleNode.textContent.trim();
  if (text) subtitle = text;
}

const avatarNode = instance.findText('Avatar', { traverseInstances: true });
let avatarInitials = 'JD';
if (avatarNode && avatarNode.type !== 'ERROR' && 'textContent' in avatarNode) {
  const text = avatarNode.textContent.trim();
  if (text) avatarInitials = text.slice(0, 3);
}

const showTopRowProp = showTopRow === false ? figma.code` showTopRow={false}` : '';
const showBreadcrumbsProp = showBreadcrumbs === false ? figma.code` showBreadcrumbs={false}` : '';
const showPageTitleProp = showPageTitle === false ? figma.code` showPageTitle={false}` : '';
const showDataLastRetrievedProp =
  showDataLastRetrieved === false ? figma.code` showDataLastRetrieved={false}` : '';
const showCollapsibleButtonProp =
  showCollapsibleButton === false ? figma.code` showCollapsibleButton={false}` : '';

const subtitleProp = type === 'default' ? figma.code`
      subtitle="${subtitle}"` : '';

const tabsProp =
  type === 'tabs'
    ? figma.code`
      tabItems={[
        { key: '1', label: 'Tab title' },
        { key: '2', label: 'Tab title' },
        { key: '3', label: 'Tab title' },
        { key: '4', label: 'Tab title' },
        { key: '5', label: 'Tab title' },
        { key: '6', label: 'Tab title' },
      ]}
      defaultActiveTabKey="1"`
    : '';

export default {
  example: figma.code`
    <FmsHeaderBar
      type="${type}"${showTopRowProp}${showBreadcrumbsProp}${showPageTitleProp}${showDataLastRetrievedProp}${showCollapsibleButtonProp}
      title="${title}"${subtitleProp}
      lastRetrievedAt="01 Oct 2024, 09:15 SGT"
      avatarInitials="${avatarInitials}"
      actions={
        <FmsButton variant="secondary" size="small">
          View in Qlik
        </FmsButton>
      }${tabsProp}
    />
  `,
  imports: ['import { FmsButton, FmsHeaderBar } from "@fms/ui"'],
  id: 'fms-header-bar',
  metadata: { nestable: false },
};