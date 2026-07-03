import { RichTextEditor } from './RichTextEditor';

export function RichTextEditorDemo() {
  return (
    <section className="component-demo" aria-labelledby="editor-demo-title">
      <h2 id="editor-demo-title">Rich text editor</h2>
      <RichTextEditor
        label="Event description"
        defaultHtml="<h2>Design systems meetup</h2><p>Join us for an evening of <strong>practical talks</strong> and community discussion.</p><ul><li>Accessible components</li><li>Design tokens</li><li>Frontend architecture</li></ul><pre>npm run build</pre>"
      />
    </section>
  );
}
