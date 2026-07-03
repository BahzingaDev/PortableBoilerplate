import { FileUploader } from './FileUploader';

function simulateUpload(
  _file: File,
  reportProgress: (percentage: number) => void,
  signal: AbortSignal,
) {
  return new Promise<void>((resolve, reject) => {
    let progress = 0;
    const timer = window.setInterval(() => {
      progress += 10;
      reportProgress(progress);
      if (progress >= 100) {
        window.clearInterval(timer);
        resolve();
      }
    }, 180);

    signal.addEventListener('abort', () => {
      window.clearInterval(timer);
      reject(new DOMException('Upload cancelled', 'AbortError'));
    }, { once: true });
  });
}

export function FileUploaderDemo() {
  return (
    <section className="component-demo" aria-labelledby="uploader-demo-title">
      <h2 id="uploader-demo-title">File uploader</h2>
      <FileUploader
        accept="image/*,.pdf"
        hint="Drop images or PDFs here, or click to browse."
        maxFiles={4}
        maxSizeBytes={5 * 1024 * 1024}
        uploadFile={simulateUpload}
      />
    </section>
  );
}
