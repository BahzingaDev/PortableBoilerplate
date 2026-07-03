import { useState } from 'react';
import type { ReactNode } from 'react';

export interface TreeNode {
  id: string;
  label: string;
  icon?: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
  children?: readonly TreeNode[];
}

interface TreeViewProps {
  nodes: readonly TreeNode[];
  selectedId?: string;
  defaultExpandedIds?: readonly string[];
  checkedIds?: readonly string[];
  checkable?: boolean;
  onSelect?: (node: TreeNode) => void;
  onCheckedChange?: (ids: readonly string[]) => void;
  ariaLabel?: string;
}

export function TreeView({ nodes, selectedId, defaultExpandedIds = [], checkedIds = [], checkable = false, onSelect, onCheckedChange, ariaLabel = 'Tree navigation' }: TreeViewProps) {
  const [expanded, setExpanded] = useState(() => new Set(defaultExpandedIds));

  function toggleExpanded(id: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function toggleChecked(id: string) {
    const next = new Set(checkedIds);
    if (next.has(id)) next.delete(id); else next.add(id);
    onCheckedChange?.([...next]);
  }

  const renderNodes = (items: readonly TreeNode[], level: number) => (
    <ul role={level === 1 ? 'tree' : 'group'} aria-label={level === 1 ? ariaLabel : undefined}>
      {items.map((node) => {
        const hasChildren = Boolean(node.children?.length);
        const isExpanded = expanded.has(node.id);
        return (
          <li role="treeitem" aria-level={level} aria-expanded={hasChildren ? isExpanded : undefined} aria-selected={selectedId === node.id} aria-disabled={node.disabled || undefined} key={node.id}>
            <div className={`tree-row ${selectedId === node.id ? 'is-selected' : ''} ${node.disabled ? 'is-disabled' : ''}`} style={{ '--tree-level': level } as React.CSSProperties}>
              {hasChildren ? <button className="tree-toggle" type="button" aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${node.label}`} onClick={() => toggleExpanded(node.id)}>{isExpanded ? '▾' : '▸'}</button> : <span className="tree-spacer" />}
              {checkable && <input type="checkbox" checked={checkedIds.includes(node.id)} disabled={node.disabled} aria-label={`Select ${node.label}`} onChange={() => toggleChecked(node.id)} />}
              <button className="tree-label" type="button" disabled={node.disabled} onClick={() => onSelect?.(node)} onDoubleClick={() => hasChildren && toggleExpanded(node.id)} onKeyDown={(event) => {
                if (event.key === 'ArrowRight' && hasChildren && !isExpanded) toggleExpanded(node.id);
                if (event.key === 'ArrowLeft' && hasChildren && isExpanded) toggleExpanded(node.id);
              }}>
                {node.icon && <span className="tree-icon" aria-hidden="true">{node.icon}</span>}
                <span>{node.label}</span>
                {node.meta && <span className="tree-meta">{node.meta}</span>}
              </button>
            </div>
            {hasChildren && isExpanded && renderNodes(node.children!, level + 1)}
          </li>
        );
      })}
    </ul>
  );

  return <div className="tree-view">{renderNodes(nodes, 1)}</div>;
}
