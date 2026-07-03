import { useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react';

interface SplitPaneProps {
  primary: ReactNode;
  secondary: ReactNode;
  orientation?: 'horizontal' | 'vertical';
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  primaryLabel?: string;
  secondaryLabel?: string;
}

export function SplitPane({ primary, secondary, orientation = 'horizontal', defaultSize = 50, minSize = 20, maxSize = 80, primaryLabel = 'Primary panel', secondaryLabel = 'Secondary panel' }: SplitPaneProps) {
  const [size, setSize] = useState(defaultSize);
  const rootRef = useRef<HTMLDivElement>(null);
  const horizontal = orientation === 'horizontal';
  const clamp = (value: number) => Math.min(maxSize, Math.max(minSize, value));

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.hasPointerCapture(event.pointerId) || !rootRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    const value = horizontal ? ((event.clientX - rect.left) / rect.width) * 100 : ((event.clientY - rect.top) / rect.height) * 100;
    setSize(clamp(value));
  }

  return (
    <div className={`split-pane split-pane-${orientation}`} ref={rootRef} style={{ '--split-size': `${size}%` } as React.CSSProperties}>
      <section className="split-panel split-panel-primary" aria-label={primaryLabel}>{primary}</section>
      <div className="split-handle" role="separator" tabIndex={0} aria-label="Resize panels" aria-orientation={horizontal ? 'vertical' : 'horizontal'} aria-valuemin={minSize} aria-valuemax={maxSize} aria-valuenow={Math.round(size)} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onKeyDown={(event) => {
        const decrement = horizontal ? event.key === 'ArrowLeft' : event.key === 'ArrowUp';
        const increment = horizontal ? event.key === 'ArrowRight' : event.key === 'ArrowDown';
        if (decrement || increment) { event.preventDefault(); setSize((current) => clamp(current + (increment ? 5 : -5))); }
        if (event.key === 'Home') setSize(minSize);
        if (event.key === 'End') setSize(maxSize);
      }}><span /></div>
      <section className="split-panel split-panel-secondary" aria-label={secondaryLabel}>{secondary}</section>
    </div>
  );
}
