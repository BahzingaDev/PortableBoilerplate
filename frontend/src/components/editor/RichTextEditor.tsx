import { useId, useRef } from 'react';
import type { CSSProperties, FormEvent, MouseEvent } from 'react';

interface RichTextEditorProps {
  label: string;
  defaultHtml?: string;
  placeholder?: string;
  minHeight?: string;
  disabled?: boolean;
  onHtmlChange?: (html: string) => void;
}

type EditorCommand =
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strikeThrough'
  | 'foreColor'
  | 'insertOrderedList'
  | 'insertUnorderedList'
  | 'undo'
  | 'redo';

export function RichTextEditor({
  label,
  defaultHtml = '<h2>Rich text example</h2><p>Select text and use the toolbar to apply formatting.</p>',
  placeholder = 'Start writing…',
  minHeight = '14rem',
  disabled = false,
  onHtmlChange,
}: RichTextEditorProps) {
  const editorId = useId();
  const editorRef = useRef<HTMLDivElement>(null);
  const savedRange = useRef<Range | null>(null);
  const style = { '--editor-min-height': minHeight } as CSSProperties;

  function saveSelection() {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || !editorRef.current) return;
    const range = selection.getRangeAt(0);
    if (editorRef.current.contains(range.commonAncestorContainer)) {
      savedRange.current = range.cloneRange();
    }
  }

  function restoreSelection() {
    const selection = window.getSelection();
    if (!selection || !savedRange.current) return;
    selection.removeAllRanges();
    selection.addRange(savedRange.current);
  }

  function emit() {
    if (editorRef.current) onHtmlChange?.(editorRef.current.innerHTML);
  }

  function run(command: EditorCommand, value?: string) {
    if (disabled) return;
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand(command, false, value);
    saveSelection();
    emit();
  }

  function formatBlock(block: 'p' | 'h1' | 'h2' | 'h3' | 'blockquote' | 'pre') {
    if (disabled) return;
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand('formatBlock', false, block);
    saveSelection();
    emit();
  }

  function handleInput(_event: FormEvent<HTMLDivElement>) {
    saveSelection();
    emit();
  }

  const preventSelectionLoss = (event: MouseEvent) => event.preventDefault();

  return (
    <div className={`rich-editor ${disabled ? 'is-disabled' : ''}`} style={style}>
      <label className="field-label" id={`${editorId}-label`}>{label}</label>
      <div className="rich-editor-shell">
        <div className="rich-editor-toolbar" role="toolbar" aria-label={`${label} formatting controls`}>
          <select
            aria-label="Text style"
            defaultValue="p"
            disabled={disabled}
            onPointerDown={saveSelection}
            onChange={(event) => formatBlock(event.target.value as 'p' | 'h1' | 'h2' | 'h3' | 'blockquote' | 'pre')}
          >
            <option value="p">Paragraph</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="blockquote">Quote</option>
            <option value="pre">Code block</option>
          </select>
          <span className="rich-editor-toolbar-group">
            <button type="button" disabled={disabled} aria-label="Bold" title="Bold" onMouseDown={preventSelectionLoss} onClick={() => run('bold')}><strong>B</strong></button>
            <button type="button" disabled={disabled} aria-label="Italic" title="Italic" onMouseDown={preventSelectionLoss} onClick={() => run('italic')}><em>I</em></button>
            <button type="button" disabled={disabled} aria-label="Underline" title="Underline" onMouseDown={preventSelectionLoss} onClick={() => run('underline')}><u>U</u></button>
            <button type="button" disabled={disabled} aria-label="Strikethrough" title="Strikethrough" onMouseDown={preventSelectionLoss} onClick={() => run('strikeThrough')}><s>S</s></button>
          </span>
          <span className="rich-editor-toolbar-group">
            <button type="button" disabled={disabled} aria-label="Bulleted list" title="Bulleted list" onMouseDown={preventSelectionLoss} onClick={() => run('insertUnorderedList')}>• List</button>
            <button type="button" disabled={disabled} aria-label="Numbered list" title="Numbered list" onMouseDown={preventSelectionLoss} onClick={() => run('insertOrderedList')}>1. List</button>
            <button type="button" disabled={disabled} aria-label="Code block" title="Code block" onMouseDown={preventSelectionLoss} onClick={() => formatBlock('pre')}>&lt;/&gt;</button>
          </span>
          <label className="rich-editor-colour" title="Text colour">
            <span className="a11y-visually-hidden">Text colour</span>
            <span aria-hidden="true">A</span>
            <input
              type="color"
              defaultValue="#4e95d9"
              disabled={disabled}
              onPointerDown={saveSelection}
              onChange={(event) => run('foreColor', event.target.value)}
            />
          </label>
          <span className="rich-editor-toolbar-group rich-editor-history">
            <button type="button" disabled={disabled} aria-label="Undo" title="Undo" onMouseDown={preventSelectionLoss} onClick={() => run('undo')}>↶</button>
            <button type="button" disabled={disabled} aria-label="Redo" title="Redo" onMouseDown={preventSelectionLoss} onClick={() => run('redo')}>↷</button>
          </span>
        </div>
        <div
          className="rich-editor-content"
          ref={editorRef}
          id={editorId}
          role="textbox"
          aria-labelledby={`${editorId}-label`}
          aria-multiline="true"
          contentEditable={!disabled}
          suppressContentEditableWarning
          data-placeholder={placeholder}
          dangerouslySetInnerHTML={{ __html: defaultHtml }}
          onInput={handleInput}
          onKeyUp={saveSelection}
          onMouseUp={saveSelection}
          onBlur={saveSelection}
        />
      </div>
      <p className="field-hint">HTML output should be sanitised before rendering content from untrusted users.</p>
    </div>
  );
}
