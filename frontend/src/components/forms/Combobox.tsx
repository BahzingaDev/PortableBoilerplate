import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';

export interface ComboboxOption {
  id: string;
  label: string;
  value?: string;
  keywords?: readonly string[];
  icon?: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
}

interface ComboboxProps {
  label: string;
  options: readonly ComboboxOption[];
  selectedId?: string | null;
  defaultSelectedId?: string;
  placeholder?: string;
  noResultsText?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  onSelectionChange?: (option: ComboboxOption | null) => void;
}

export function Combobox({
  label,
  options,
  selectedId,
  defaultSelectedId,
  placeholder = 'Search options…',
  noResultsText = 'No matching options',
  name,
  disabled = false,
  required = false,
  onSelectionChange,
}: ComboboxProps) {
  const inputId = useId();
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef(new Map<string, HTMLLIElement>());
  const [internalSelectedId, setInternalSelectedId] = useState(defaultSelectedId ?? null);
  const effectiveSelectedId = selectedId === undefined ? internalSelectedId : selectedId;
  const selectedOption = options.find((option) => option.id === effectiveSelectedId) ?? null;
  const [query, setQuery] = useState(selectedOption?.label ?? '');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredOptions = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase();

    if (!normalized || selectedOption?.label === query) {
      return options.filter((option) => !option.disabled);
    }

    return options.filter((option) => {
      if (option.disabled) return false;
      const searchable = [option.label, ...(option.keywords ?? [])].join(' ').toLocaleLowerCase();
      return searchable.includes(normalized);
    });
  }, [options, query, selectedOption?.label]);

  useEffect(() => {
    if (selectedOption && !open) {
      setQuery(selectedOption.label);
    }
  }, [open, selectedOption]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const activeOption = filteredOptions[activeIndex];
    if (open && activeOption) {
      optionRefs.current.get(activeOption.id)?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, filteredOptions, open]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery(selectedOption?.label ?? '');
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [selectedOption]);

  function select(option: ComboboxOption) {
    if (selectedId === undefined) {
      setInternalSelectedId(option.id);
    }
    setQuery(option.label);
    setOpen(false);
    onSelectionChange?.(option);
  }

  function clear() {
    if (selectedId === undefined) {
      setInternalSelectedId(null);
    }
    setQuery('');
    setOpen(false);
    onSelectionChange?.(null);
  }

  const activeOption = filteredOptions[activeIndex];

  return (
    <div className="combobox-field" ref={rootRef}>
      <label className="field-label" htmlFor={inputId}>
        {label}{required && <span className="field-required"> *</span>}
      </label>
      <div className="combobox-control">
        <input
          id={inputId}
          role="combobox"
          type="text"
          value={query}
          placeholder={placeholder}
          autoComplete="off"
          disabled={disabled}
          required={required}
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={open && activeOption ? `${listboxId}-${activeOption.id}` : undefined}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            if (selectedId === undefined) {
              setInternalSelectedId(null);
            }
            if (effectiveSelectedId) {
              onSelectionChange?.(null);
            }
            setQuery(event.target.value);
            setOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              setOpen(true);
              if (filteredOptions.length > 0) {
                setActiveIndex((index) => Math.min(index + 1, filteredOptions.length - 1));
              }
            } else if (event.key === 'ArrowUp') {
              event.preventDefault();
              setOpen(true);
              setActiveIndex((index) => Math.max(index - 1, 0));
            } else if (event.key === 'Home' && open) {
              event.preventDefault();
              setActiveIndex(0);
            } else if (event.key === 'End' && open) {
              event.preventDefault();
              setActiveIndex(Math.max(filteredOptions.length - 1, 0));
            } else if (event.key === 'Enter' && open && activeOption) {
              event.preventDefault();
              select(activeOption);
            } else if (event.key === 'Escape') {
              event.preventDefault();
              setOpen(false);
              setQuery(selectedOption?.label ?? '');
            }
          }}
        />
        {query && !disabled && (
          <button className="combobox-clear" type="button" aria-label={`Clear ${label}`} onClick={clear}>×</button>
        )}
        <button
          className="combobox-toggle"
          type="button"
          aria-label={`${open ? 'Close' : 'Open'} ${label} options`}
          aria-expanded={open}
          aria-controls={listboxId}
          disabled={disabled}
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="m6.5 8 3.5 3.5L13.5 8" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </div>

      {name && <input type="hidden" name={name} value={selectedOption?.value ?? selectedOption?.id ?? ''} />}

      {open && !disabled && (
        <ul className="combobox-listbox" id={listboxId} role="listbox" aria-label={label}>
          {filteredOptions.length === 0 ? (
            <li className="combobox-empty">{noResultsText}</li>
          ) : filteredOptions.map((option, index) => (
            <li
              className={`combobox-option ${index === activeIndex ? 'is-active' : ''}`}
              key={option.id}
              ref={(node) => {
                if (node) optionRefs.current.set(option.id, node);
                else optionRefs.current.delete(option.id);
              }}
              id={`${listboxId}-${option.id}`}
              role="option"
              aria-selected={option.id === effectiveSelectedId}
              onMouseDown={(event) => event.preventDefault()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => select(option)}
            >
              {option.icon && <span className="combobox-option-icon" aria-hidden="true">{option.icon}</span>}
              <span className="combobox-option-label">{option.label}</span>
              {option.meta && <span className="combobox-option-meta">{option.meta}</span>}
              {option.id === effectiveSelectedId && <span aria-hidden="true">✓</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
