import { useState } from 'react';
import { BottomSheet, Drawer } from './Drawer';

export function DrawerDemo() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <section className="component-demo" aria-labelledby="drawer-demo-title">
      <h2 id="drawer-demo-title">Drawer / bottom sheet</h2>
      <div className="component-demo-actions">
        <button className="button button-call-to-action-outline" type="button" onClick={() => setDrawerOpen(true)}>Open drawer</button>
        <button className="button button-user-action" type="button" onClick={() => setSheetOpen(true)}>Open bottom sheet</button>
      </div>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Project settings"
        description="A generic right-side drawer with focus management."
        footer={<button className="button button-call-to-action button-full-width" type="button" onClick={() => setDrawerOpen(false)}>Save settings</button>}
      >
        <div className="layout-stack">
          <label className="field"><span className="field-label">Project name</span><input className="field-control" defaultValue="Portable Boilerplate" /></label>
          <label className="field"><span className="field-label">Visibility</span><select className="field-control" defaultValue="private"><option value="private">Private</option><option value="public">Public</option></select></label>
        </div>
      </Drawer>

      <BottomSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title="Choose an action"
        description="Bottom sheets are useful for compact mobile choices."
      >
        <div className="layout-stack">
          <button className="button button-user-action button-full-width" type="button">Share project</button>
          <button className="button button-user-action button-full-width" type="button">Duplicate project</button>
          <button className="button button-user-action-danger button-full-width" type="button">Archive project</button>
        </div>
      </BottomSheet>
    </section>
  );
}
