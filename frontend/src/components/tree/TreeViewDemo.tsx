import { useState } from 'react';
import { TreeView } from './TreeView';
import type { TreeNode } from './TreeView';

const FolderIcon = () => <span>◇</span>;
const FileIcon = () => <span>·</span>;
const nodes: readonly TreeNode[] = [
  { id: 'src', label: 'src', icon: <FolderIcon />, meta: '12', children: [
    { id: 'components', label: 'components', icon: <FolderIcon />, children: [
      { id: 'calendar', label: 'Calendar.tsx', icon: <FileIcon />, meta: 'TSX' },
      { id: 'tree', label: 'TreeView.tsx', icon: <FileIcon />, meta: 'TSX' },
    ] },
    { id: 'styles', label: 'styles', icon: <FolderIcon />, children: [{ id: 'global', label: 'global.css', icon: <FileIcon />, meta: 'CSS' }] },
  ] },
  { id: 'public', label: 'public', icon: <FolderIcon />, children: [{ id: 'assets', label: 'assets', icon: <FolderIcon /> }] },
  { id: 'package', label: 'package.json', icon: <FileIcon />, meta: 'JSON' },
];

export function TreeViewDemo() {
  const [selected, setSelected] = useState('calendar');
  const [checked, setChecked] = useState<readonly string[]>(['calendar']);
  return (
    <section className="component-demo" aria-labelledby="tree-demo-title">
      <h2 id="tree-demo-title">Tree view</h2>
      <p>Nested, selectable, checkable nodes with metadata and keyboard expansion.</p>
      <TreeView nodes={nodes} selectedId={selected} defaultExpandedIds={['src', 'components']} checkable checkedIds={checked} onSelect={(node) => setSelected(node.id)} onCheckedChange={setChecked} />
    </section>
  );
}
