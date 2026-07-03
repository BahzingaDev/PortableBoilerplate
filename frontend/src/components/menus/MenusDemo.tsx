import { useToast } from '../feedback/ToastProvider';
import { ActionMenu } from './ActionMenu';
import { ContextMenu } from './ContextMenu';
import type { MenuItem } from './MenuSurface';

export function MenusDemo() {
  const { showToast } = useToast();
  const items: readonly MenuItem[] = [
    { id: 'open', label: 'Open', shortcut: 'Enter', onSelect: () => showToast({ title: 'Open selected', variant: 'info' }) },
    { id: 'duplicate', label: 'Duplicate', shortcut: 'Ctrl D', onSelect: () => showToast({ title: 'Item duplicated', variant: 'success' }) },
    { id: 'rename', label: 'Rename', shortcut: 'F2' },
    { id: 'delete', label: 'Delete', shortcut: 'Del', danger: true, separatorBefore: true },
  ];

  return (
    <section className="component-demo" aria-labelledby="menus-demo-title">
      <h2 id="menus-demo-title">Action / context menus</h2>
      <div className="menu-demo-grid">
        <ActionMenu
          trigger={<span>Actions ···</span>}
          triggerLabel="Project actions"
          triggerClassName="button button-user-action"
          items={items}
          align="start"
        />
        <ContextMenu items={items}>
          <div className="context-menu-demo-target">
            Right-click here, or focus and press Shift + F10.
          </div>
        </ContextMenu>
      </div>
    </section>
  );
}
