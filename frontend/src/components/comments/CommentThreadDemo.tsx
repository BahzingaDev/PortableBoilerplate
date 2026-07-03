import { useState } from 'react';
import { CommentThread } from './CommentThread';
import type { CommentAuthor, CommentItem } from './CommentThread';

const currentUser: CommentAuthor = { id: 'alex', name: 'Alex Morgan' };
const people: readonly CommentAuthor[] = [currentUser, { id: 'amelia', name: 'Amelia Hart' }, { id: 'noah', name: 'Noah Williams' }];
const initial: readonly CommentItem[] = [
  { id: 'c1', author: people[1], body: 'The new calendar view is looking strong. @AlexMorgan could we add keyboard controls?', timestamp: '18 minutes ago', replies: [
    { id: 'c2', author: currentUser, body: 'Absolutely — the view and date controls are keyboard accessible now.', timestamp: '12 minutes ago' },
  ] },
  { id: 'c3', author: people[2], body: 'I tested the carousel swipe gesture on mobile and it feels natural.', timestamp: '5 minutes ago' },
];

export function CommentThreadDemo() {
  const [comments, setComments] = useState(initial);
  return <section className="component-demo" aria-labelledby="comments-demo-title"><h2 id="comments-demo-title">Comment thread</h2><p>Replies, mentions, and inline editing for the current user.</p><CommentThread comments={comments} currentUser={currentUser} mentionUsers={people} onChange={setComments} /></section>;
}
