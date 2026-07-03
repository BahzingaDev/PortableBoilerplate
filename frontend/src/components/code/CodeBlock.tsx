import { useEffect, useState } from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  defaultWrap?: boolean;
  highlightLines?: readonly number[];
  copyable?: boolean;
}

export function CodeBlock({
  code,
  language = 'text',
  filename,
  showLineNumbers = true,
  defaultWrap = false,
  highlightLines = [],
  copyable = true,
}: CodeBlockProps) {
  const [wrapped, setWrapped] = useState(defaultWrap);
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\n$/, '').split('\n');

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    setCopied(true);
  }

  return (
    <figure className={`code-block ${wrapped ? 'is-wrapped' : ''}`}>
      <figcaption className="code-block-header">
        <span>{filename ?? language}</span>
        <div className="code-block-actions">
          <button type="button" aria-pressed={wrapped} onClick={() => setWrapped((value) => !value)}>
            {wrapped ? 'No wrap' : 'Wrap'}
          </button>
          {copyable && <button type="button" onClick={copy}>{copied ? 'Copied!' : 'Copy'}</button>}
        </div>
      </figcaption>
      <pre tabIndex={0} aria-label={`${language} code${filename ? ` from ${filename}` : ''}`}>
        <code>
          {lines.map((line, index) => {
            const lineNumber = index + 1;
            return (
              <span className={`code-line ${highlightLines.includes(lineNumber) ? 'is-highlighted' : ''}`} key={lineNumber}>
                {showLineNumbers && <span className="code-line-number" aria-hidden="true">{lineNumber}</span>}
                <span className="code-line-content">{line || ' '}</span>
              </span>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}
