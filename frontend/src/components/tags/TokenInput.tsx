import { useId, useState } from 'react';
import type { ClipboardEvent, KeyboardEvent } from 'react';
import { Tag } from './Tag';

interface TokenInputProps {
  label: string;
  tokens?: readonly string[];
  defaultTokens?: readonly string[];
  placeholder?: string;
  maxTokens?: number;
  disabled?: boolean;
  allowDuplicates?: boolean;
  separators?: readonly string[];
  validateToken?: (token: string) => string | null;
  onChange?: (tokens: readonly string[]) => void;
}

export function TokenInput({
  label,
  tokens,
  defaultTokens = [],
  placeholder = 'Type and press Enter…',
  maxTokens = 10,
  disabled = false,
  allowDuplicates = false,
  separators = [',', 'Enter'],
  validateToken,
  onChange,
}: TokenInputProps) {
  const inputId = useId();
  const errorId = useId();
  const [internalTokens, setInternalTokens] = useState<readonly string[]>(defaultTokens);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const effectiveTokens = tokens ?? internalTokens;

  function update(next: readonly string[]) {
    if (tokens === undefined) setInternalTokens(next);
    onChange?.(next);
  }

  function add(raw: string) {
    const token = raw.trim();
    if (!token) return;
    if (effectiveTokens.length >= maxTokens) {
      setError(`A maximum of ${maxTokens} tokens is allowed.`);
      return;
    }
    if (!allowDuplicates && effectiveTokens.some((current) => current.toLocaleLowerCase() === token.toLocaleLowerCase())) {
      setError('That token has already been added.');
      return;
    }
    const validationError = validateToken?.(token);
    if (validationError) {
      setError(validationError);
      return;
    }
    update([...effectiveTokens, token]);
    setDraft('');
    setError(null);
  }

  function remove(index: number) {
    update(effectiveTokens.filter((_, candidate) => candidate !== index));
    setError(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (separators.includes(event.key)) {
      event.preventDefault();
      add(draft);
    } else if (event.key === 'Backspace' && !draft && effectiveTokens.length > 0) {
      remove(effectiveTokens.length - 1);
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    const pasted = event.clipboardData.getData('text');
    if (!pasted.includes(',')) return;
    event.preventDefault();
    const candidates = pasted.split(',').map((token) => token.trim()).filter(Boolean);
    const next = [...effectiveTokens];
    let nextError: string | null = null;

    for (const token of candidates) {
      if (next.length >= maxTokens) {
        nextError = `A maximum of ${maxTokens} tokens is allowed.`;
        break;
      }
      if (!allowDuplicates && next.some((current) => current.toLocaleLowerCase() === token.toLocaleLowerCase())) {
        nextError = `Skipped duplicate token: ${token}`;
        continue;
      }
      const validationError = validateToken?.(token);
      if (validationError) {
        nextError = validationError;
        continue;
      }
      next.push(token);
    }

    update(next);
    setDraft('');
    setError(nextError);
  }

  return (
    <div className="token-field">
      <label className="field-label" htmlFor={inputId}>{label}</label>
      <div className={`token-input ${error ? 'is-invalid' : ''} ${disabled ? 'is-disabled' : ''}`}>
        {effectiveTokens.map((token, index) => (
          <Tag key={`${token}-${index}`} tone="primary" removable={!disabled} removeLabel={`Remove ${token}`} onRemove={() => remove(index)}>
            {token}
          </Tag>
        ))}
        <input
          id={inputId}
          value={draft}
          type="text"
          disabled={disabled || effectiveTokens.length >= maxTokens}
          placeholder={effectiveTokens.length === 0 ? placeholder : ''}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => { setDraft(event.target.value); setError(null); }}
          onKeyDown={handleKeyDown}
          onBlur={() => add(draft)}
          onPaste={handlePaste}
        />
      </div>
      <div className="token-field-footer">
        {error ? <span className="field-error" id={errorId}>{error}</span> : <span className="field-hint">Enter or comma adds a token; Backspace removes the last.</span>}
        <span>{effectiveTokens.length}/{maxTokens}</span>
      </div>
    </div>
  );
}
