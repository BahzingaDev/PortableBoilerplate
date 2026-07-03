import { CodeBlock } from './CodeBlock';

const example = `import { ToastProvider } from './components/feedback';

export function Root() {
  return (
    <ToastProvider>
      <App />
    </ToastProvider>
  );
}`;

export function CodeBlockDemo() {
  return (
    <section className="component-demo" aria-labelledby="code-demo-title">
      <h2 id="code-demo-title">Code block</h2>
      <CodeBlock code={example} language="tsx" filename="main.tsx" highlightLines={[1, 5]} />
    </section>
  );
}
