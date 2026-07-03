import { Tag } from './Tag';
import { TokenInput } from './TokenInput';

export function TagsDemo() {
  return (
    <section className="component-demo" aria-labelledby="tags-demo-title">
      <h2 id="tags-demo-title">Tags / chips / token input</h2>
      <div className="tag-demo-row" aria-label="Tag colour examples">
        <Tag tone="neutral">Draft</Tag>
        <Tag tone="success">Active</Tag>
        <Tag tone="warning">Review</Tag>
        <Tag tone="danger">Blocked</Tag>
        <Tag tone="info">Updated</Tag>
      </div>
      <TokenInput
        label="Project labels"
        defaultTokens={['React', 'TypeScript']}
        maxTokens={6}
        validateToken={(token) => token.length < 2 ? 'Tokens must contain at least two characters.' : null}
      />
    </section>
  );
}
