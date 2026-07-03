import { useEffect, useId, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';

export type UploadStatus = 'ready' | 'uploading' | 'success' | 'error' | 'cancelled';

export interface UploadEntry {
  id: string;
  file: File;
  progress: number;
  status: UploadStatus;
  error?: string;
}

interface FileUploaderProps {
  label?: string;
  hint?: string;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSizeBytes?: number;
  disabled?: boolean;
  uploadFile?: (
    file: File,
    reportProgress: (percentage: number) => void,
    signal: AbortSignal,
  ) => Promise<void>;
  onFilesChange?: (files: readonly File[]) => void;
}

let uploadSequence = 0;

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
}

function fileMatchesAccept(file: File, accept?: string) {
  if (!accept) return true;

  return accept.split(',').map((part) => part.trim().toLowerCase()).some((rule) => {
    if (rule.startsWith('.')) return file.name.toLowerCase().endsWith(rule);
    if (rule.endsWith('/*')) return file.type.startsWith(rule.slice(0, -1));
    return file.type.toLowerCase() === rule;
  });
}

export function FileUploader({
  label = 'Upload files',
  hint = 'Drag files here or choose from your device.',
  accept,
  multiple = true,
  maxFiles = 5,
  maxSizeBytes = 10 * 1024 * 1024,
  disabled = false,
  uploadFile,
  onFilesChange,
}: FileUploaderProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const controllers = useRef(new Map<string, AbortController>());
  const [entries, setEntries] = useState<UploadEntry[]>([]);
  const [dragging, setDragging] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);

  useEffect(() => () => {
    controllers.current.forEach((controller) => controller.abort());
    controllers.current.clear();
  }, []);

  function notify(next: UploadEntry[]) {
    onFilesChange?.(next.filter((entry) => entry.status !== 'cancelled').map((entry) => entry.file));
  }

  async function startUpload(id: string, file: File) {
    if (!uploadFile) return;

    const controller = new AbortController();
    controllers.current.set(id, controller);
    setEntries((current) => current.map((entry) =>
      entry.id === id ? { ...entry, status: 'uploading', progress: 0 } : entry,
    ));

    try {
      await uploadFile(
        file,
        (progress) => setEntries((current) => current.map((entry) =>
          entry.id === id
            ? { ...entry, progress: Math.max(0, Math.min(100, progress)) }
            : entry,
        )),
        controller.signal,
      );

      setEntries((current) => current.map((entry) =>
        entry.id === id ? { ...entry, status: 'success', progress: 100 } : entry,
      ));
    } catch (error) {
      if (controller.signal.aborted) {
        setEntries((current) => current.map((entry) =>
          entry.id === id ? { ...entry, status: 'cancelled', error: undefined } : entry,
        ));
      } else {
        setEntries((current) => current.map((entry) =>
          entry.id === id
            ? { ...entry, status: 'error', error: error instanceof Error ? error.message : 'Upload failed' }
            : entry,
        ));
      }
    } finally {
      controllers.current.delete(id);
    }
  }

  function addFiles(fileList: FileList | readonly File[]) {
    const incoming = Array.from(fileList);
    setGeneralError(null);

    if (entries.length + incoming.length > maxFiles) {
      setGeneralError(`You can upload up to ${maxFiles} files.`);
      return;
    }

    const nextEntries: UploadEntry[] = [];

    incoming.forEach((file) => {
      uploadSequence += 1;
      const id = `upload-${uploadSequence}`;
      let error: string | undefined;

      if (!fileMatchesAccept(file, accept)) error = 'File type is not accepted.';
      else if (file.size > maxSizeBytes) error = `File exceeds ${formatBytes(maxSizeBytes)}.`;

      nextEntries.push({
        id,
        file,
        progress: 0,
        status: error ? 'error' : 'ready',
        error,
      });
    });

    const combined = multiple ? [...entries, ...nextEntries] : nextEntries.slice(0, 1);
    setEntries(combined);
    notify(combined);

    nextEntries.filter((entry) => entry.status === 'ready').forEach((entry) => {
      void startUpload(entry.id, entry.file);
    });
  }

  function remove(id: string) {
    controllers.current.get(id)?.abort();
    const next = entries.filter((entry) => entry.id !== id);
    setEntries(next);
    notify(next);
  }

  function cancel(id: string) {
    controllers.current.get(id)?.abort();
  }

  function handleInput(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) addFiles(event.target.files);
    event.target.value = '';
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (!disabled) addFiles(event.dataTransfer.files);
  }

  return (
    <div className="file-uploader">
      <input
        className="a11y-visually-hidden"
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleInput}
      />
      <div
        className={`file-dropzone ${dragging ? 'is-dragging' : ''} ${disabled ? 'is-disabled' : ''}`}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-controls={inputId}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(event) => { event.preventDefault(); if (!disabled) setDragging(true); }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false);
        }}
        onDrop={handleDrop}
      >
        <span className="file-dropzone-icon" aria-hidden="true">↑</span>
        <strong>{label}</strong>
        <span>{hint}</span>
        <small>Maximum {maxFiles} files, {formatBytes(maxSizeBytes)} each</small>
      </div>

      {generalError && <p className="file-upload-error" role="alert">{generalError}</p>}

      {entries.length > 0 && (
        <ul className="file-upload-list" aria-label="Selected files">
          {entries.map((entry) => (
            <li className={`file-upload-item is-${entry.status}`} key={entry.id}>
              <span className="file-upload-file-icon" aria-hidden="true">▧</span>
              <div className="file-upload-details">
                <strong>{entry.file.name}</strong>
                <span>{formatBytes(entry.file.size)} · {entry.status}</span>
                {entry.error && <span className="file-upload-error">{entry.error}</span>}
                {entry.status === 'uploading' && (
                  <div className="file-upload-progress" role="progressbar" aria-label={`Uploading ${entry.file.name}`} aria-valuenow={entry.progress} aria-valuemin={0} aria-valuemax={100}>
                    <span style={{ width: `${entry.progress}%` }} />
                  </div>
                )}
              </div>
              {entry.status === 'uploading' ? (
                <button type="button" aria-label={`Cancel ${entry.file.name}`} onClick={() => cancel(entry.id)}>Cancel</button>
              ) : (
                <button type="button" aria-label={`Remove ${entry.file.name}`} onClick={() => remove(entry.id)}>Remove</button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
