import { useState } from 'react';
import { useToast } from '../feedback/ToastProvider';
import { Tag } from '../tags/Tag';
import { ActivityFeed } from './ActivityFeed';
import type { ActivityFeedItem } from './ActivityFeed';

const initialItems: readonly ActivityFeedItem[] = [
  {
    id: 'deploy',
    actor: { id: 'amelia', name: 'Amelia Hart' },
    action: <>deployed <strong>version 1.4.0</strong></>,
    timestamp: '5 minutes ago',
    dateTime: '2026-07-03T10:25:00+01:00',
    content: <p>The production deployment completed successfully.</p>,
    metadata: <Tag tone="success">Production</Tag>,
    tone: 'success',
  },
  {
    id: 'review',
    actor: { id: 'noah', name: 'Noah Williams' },
    action: <>requested your review on <strong>Navigation updates</strong></>,
    timestamp: '1 hour ago',
    dateTime: '2026-07-03T09:30:00+01:00',
    content: <blockquote>Could you check the mobile interaction states?</blockquote>,
    tone: 'primary',
    href: '#review',
  },
  {
    id: 'team-update',
    actor: { id: 'mina', name: 'Mina Chen' },
    action: <>shared a launch recap</>,
    timestamp: '2 hours ago',
    dateTime: '2026-07-03T07:40:00+01:00',
    tone: 'primary',
    post: {
      body: 'Launching the onboarding refresh with @Noah and @Amelia on the review list.',
      mentions: ['Noah', 'Amelia'],
      location: 'Studio 4',
      media: ['https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'],
      reactions: [
        { id: 'spark', emoji: '⚡', label: 'Spark', count: 5 },
        { id: 'clap', emoji: '👏', label: 'Clap', count: 2, reacted: true },
        { id: 'heart', emoji: '❤️', label: 'Love', count: 4 },
      ],
      comments: [
        {
          id: 'comment-1',
          author: { id: 'noah', name: 'Noah Williams' },
          body: 'This looks polished. I can help with the rollout.',
          timestamp: 'Just now',
        },
      ],
    },
  },
];

export function ActivityFeedDemo() {
  const { showToast } = useToast();
  const [items, setItems] = useState(initialItems);

  return (
    <section className="component-demo" aria-labelledby="activity-demo-title">
      <h2 id="activity-demo-title">Activity feed</h2>
      <ActivityFeed
        items={items}
        currentUser={{ id: 'you', name: 'You', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' }}
        mentionUsers={[
          { id: 'amelia', name: 'Amelia Hart' },
          { id: 'noah', name: 'Noah Williams' },
          { id: 'mina', name: 'Mina Chen' },
        ]}
        onItemsChange={setItems}
        onLoadMore={() => showToast({ title: 'More activity requested', message: 'Connect this action to pagination or an API.', variant: 'info' })}
      />
    </section>
  );
}
