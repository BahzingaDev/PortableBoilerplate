import { useMemo, useState } from 'react';

export interface CommentAuthor { id: string; name: string; avatar?: string; }
export interface CommentItem {
  id: string;
  author: CommentAuthor;
  body: string;
  timestamp: string;
  edited?: boolean;
  replies?: readonly CommentItem[];
}

interface CommentThreadProps {
  comments: readonly CommentItem[];
  currentUser: CommentAuthor;
  mentionUsers?: readonly CommentAuthor[];
  onChange: (comments: readonly CommentItem[]) => void;
}

function updateComment(items: readonly CommentItem[], id: string, updater: (item: CommentItem) => CommentItem): CommentItem[] {
  return items.map((item) => item.id === id ? updater(item) : { ...item, replies: item.replies ? updateComment(item.replies, id, updater) : undefined });
}

function MentionText({ text }: { text: string }) {
  return <>{text.split(/(@[\w.-]+)/g).map((part, index) => part.startsWith('@') ? <mark className="comment-mention" key={`${part}-${index}`}>{part}</mark> : part)}</>;
}

export function CommentThread({ comments, currentUser, mentionUsers = [], onChange }: CommentThreadProps) {
  const [draft, setDraft] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editBody, setEditBody] = useState('');

  const mentionQuery = useMemo(() => draft.match(/(?:^|\s)@([\w.-]*)$/)?.[1].toLowerCase(), [draft]);
  const suggestions = mentionQuery === undefined ? [] : mentionUsers.filter((user) => user.name.toLowerCase().replace(/ /g, '').includes(mentionQuery)).slice(0, 4);

  function submit(body: string, parentId?: string) {
    const item: CommentItem = { id: `comment-${Date.now()}`, author: currentUser, body: body.trim(), timestamp: 'Just now' };
    if (parentId) onChange(updateComment(comments, parentId, (parent) => ({ ...parent, replies: [...(parent.replies ?? []), item] })));
    else onChange([...comments, item]);
  }

  const renderComment = (comment: CommentItem, depth = 0) => (
    <li className="comment" key={comment.id} style={{ '--comment-depth': Math.min(depth, 3) } as React.CSSProperties}>
      <div className="comment-avatar" aria-hidden="true">{comment.author.avatar ? <img src={comment.author.avatar} alt="" /> : comment.author.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('')}</div>
      <article className="comment-content">
        <header><strong>{comment.author.name}</strong><time>{comment.timestamp}</time>{comment.edited && <span>edited</span>}</header>
        {editingId === comment.id ? (
          <form className="comment-edit" onSubmit={(event) => { event.preventDefault(); if (!editBody.trim()) return; onChange(updateComment(comments, comment.id, (item) => ({ ...item, body: editBody.trim(), edited: true }))); setEditingId(null); }}>
            <textarea value={editBody} onChange={(event) => setEditBody(event.target.value)} aria-label="Edit comment" autoFocus />
            <div><button className="button button-call-to-action button-small" type="submit">Save</button><button className="button button-navigation button-small" type="button" onClick={() => setEditingId(null)}>Cancel</button></div>
          </form>
        ) : <p><MentionText text={comment.body} /></p>}
        <footer>
          <button type="button" onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}>Reply</button>
          {comment.author.id === currentUser.id && <button type="button" onClick={() => { setEditingId(comment.id); setEditBody(comment.body); }}>Edit</button>}
        </footer>
        {replyingTo === comment.id && <CommentComposer label={`Reply to ${comment.author.name}`} value={draft} onChange={setDraft} suggestions={suggestions} onMention={(name) => setDraft((value) => value.replace(/@[\w.-]*$/, `@${name.replace(/ /g, '')} `))} onSubmit={() => { if (!draft.trim()) return; submit(draft, comment.id); setDraft(''); setReplyingTo(null); }} />}
      </article>
      {comment.replies?.length ? <ul className="comment-replies">{comment.replies.map((reply) => renderComment(reply, depth + 1))}</ul> : null}
    </li>
  );

  return (
    <div className="comment-thread">
      <CommentComposer label="Add a comment" value={replyingTo ? '' : draft} onChange={setDraft} suggestions={replyingTo ? [] : suggestions} onMention={(name) => setDraft((value) => value.replace(/@[\w.-]*$/, `@${name.replace(/ /g, '')} `))} onSubmit={() => { if (!draft.trim()) return; submit(draft); setDraft(''); }} disabled={Boolean(replyingTo)} />
      {comments.length ? <ul className="comment-list">{comments.map((comment) => renderComment(comment))}</ul> : <p className="comment-empty">No comments yet. Start the conversation.</p>}
    </div>
  );
}

function CommentComposer({ label, value, onChange, onSubmit, suggestions, onMention, disabled = false }: { label: string; value: string; onChange: (value: string) => void; onSubmit: () => void; suggestions: readonly CommentAuthor[]; onMention: (name: string) => void; disabled?: boolean }) {
  return (
    <form className="comment-composer" onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
      <label>{label}<textarea value={value} disabled={disabled} placeholder={disabled ? 'Finish your reply first' : 'Write a comment… Use @ to mention someone'} onChange={(event) => onChange(event.target.value)} /></label>
      {suggestions.length > 0 && <div className="comment-mentions" role="listbox" aria-label="Mention suggestions">{suggestions.map((user) => <button type="button" role="option" aria-selected="false" key={user.id} onClick={() => onMention(user.name)}>@{user.name.replace(/ /g, '')}</button>)}</div>}
      <button className="button button-call-to-action button-small" type="submit" disabled={disabled || !value.trim()}>Post</button>
    </form>
  );
}
