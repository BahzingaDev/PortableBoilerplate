import { SplitPane } from './SplitPane';

export function SplitPaneDemo() {
  return (
    <section className="component-demo component-demo-wide" aria-labelledby="split-pane-demo-title">
      <h2 id="split-pane-demo-title">Split panes and resizable panels</h2>
      <p>Drag the divider or use its arrow, Home, and End keys.</p>
      <SplitPane primary={<div className="split-pane-example"><strong>Navigation</strong><p>Resizable supporting content.</p></div>} secondary={<div className="split-pane-example"><strong>Workspace</strong><p>The main panel grows as its neighbour shrinks.</p></div>} defaultSize={32} minSize={18} maxSize={70} />
    </section>
  );
}
