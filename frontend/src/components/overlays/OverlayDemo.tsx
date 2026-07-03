import { Popover } from './Popover';
import { Tooltip } from './Tooltip';

export function OverlayDemo() {
  return (
    <section className="component-demo" aria-labelledby="overlay-demo-title">
      <h2 id="overlay-demo-title">Tooltip / popover</h2>
      <div className="component-demo-actions">
        <Tooltip content="A short, non-interactive hint" placement="top">
          <button className="button button-icon button-icon-soft" type="button" aria-label="Information">i</button>
        </Tooltip>
        <Popover
          trigger={<span>Open popover</span>}
          triggerLabel="Open example popover"
          triggerClassName="button button-call-to-action-outline"
          title="Example popover"
          placement="bottom-start"
        >
          {(close) => (
            <div className="popover-demo-content">
              <p>Popovers support interactive content without blocking the page.</p>
              <button className="button button-user-action button-full-width" type="button" onClick={close}>Close</button>
            </div>
          )}
        </Popover>
      </div>
    </section>
  );
}
