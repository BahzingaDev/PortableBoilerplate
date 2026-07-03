import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Avatar } from '../identity/Avatar';
import { CommentThread, type CommentAuthor, type CommentItem } from '../comments/CommentThread';
import { Reactions, type Reaction } from '../engagement/Reactions';

export interface ActivityFeedItem {
  id: string;
  actor: { id?: string; name: string; avatarUrl?: string };
  action: ReactNode;
  timestamp: string;
  dateTime?: string;
  content?: ReactNode;
  metadata?: ReactNode;
  icon?: ReactNode;
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
  href?: string;
  post?: {
    body?: string;
    mentions?: readonly string[];
    media?: readonly string[];
    location?: string;
    reactions?: readonly Reaction[];
    comments?: readonly CommentItem[];
  };
}

interface ActivityFeedProps {
  items: readonly ActivityFeedItem[];
  ariaLabel?: string;
  emptyMessage?: string;
  loadMoreLabel?: string;
  onLoadMore?: () => void;
  currentUser?: CommentAuthor;
  mentionUsers?: readonly CommentAuthor[];
  onItemsChange?: (items: readonly ActivityFeedItem[]) => void;
}

const starterReactions: readonly Reaction[] = [
  { id: 'spark', emoji: '⚡', label: 'Spark', count: 2 },
  { id: 'clap', emoji: '👏', label: 'Clap', count: 4 },
  { id: 'heart', emoji: '❤️', label: 'Love', count: 3 },
];

function MentionText({ text }: { text: string }) {
  return <>{text.split(/(@[\w.-]+)/g).map((part, index) => part.startsWith('@') ? <mark className="comment-mention" key={`${part}-${index}`}>{part}</mark> : part)}</>;
}

function getMentions(text: string) {
  return Array.from(new Set([...text.matchAll(/@([\w.-]+)/g)].map((match) => match[1])));
}

export function ActivityFeed({
  items,
  ariaLabel = 'Recent activity',
  emptyMessage = 'No recent activity.',
  loadMoreLabel = 'Load more activity',
  onLoadMore,
  currentUser,
  mentionUsers = [],
  onItemsChange,
}: ActivityFeedProps) {
  const [composerBody, setComposerBody] = useState('');
  const [composerMedia, setComposerMedia] = useState('');
  const [composerLocation, setComposerLocation] = useState('');

  const mentionQuery = useMemo(() => composerBody.match(/(?:^|\s)@([\w.-]*)$/)?.[1].toLowerCase(), [composerBody]);
  const suggestions = mentionQuery === undefined ? [] : mentionUsers.filter((user) => user.name.toLowerCase().replace(/ /g, '').includes(mentionQuery)).slice(0, 4);

  function updateItem(id: string, updater: (item: ActivityFeedItem) => ActivityFeedItem) {
    if (!onItemsChange) return;
    onItemsChange(items.map((item) => item.id === id ? updater(item) : item));
  }

  function submitPost(event?: React.FormEvent) {
    event?.preventDefault();
    const body = composerBody.trim();
    const media = composerMedia.trim();
    const location = composerLocation.trim();
    if (!body && !media && !location) return;

    const newItem: ActivityFeedItem = {
      id: `post-${Date.now()}`,
      actor: { id: currentUser?.id, name: currentUser?.name ?? 'You', avatarUrl: currentUser?.avatar },
      action: <>shared an update</>,
      timestamp: 'Just now',
      dateTime: new Date().toISOString(),
      tone: 'primary',
      post: {
        body,
        mentions: getMentions(body),
        media: media ? [media] : undefined,
        location: location || undefined,
        reactions: starterReactions.map((reaction) => ({ ...reaction })),
        comments: [],
      },
    };

    onItemsChange?.([newItem, ...items]);
    setComposerBody('');
    setComposerMedia('');
    setComposerLocation('');
  }

  function toggleReaction(itemId: string, reactionId: string) {
    updateItem(itemId, (item) => ({
      ...item,
      post: {
        ...item.post,
        reactions: item.post?.reactions?.map((reaction) => reaction.id === reactionId ? {
          ...reaction,
          reacted: !reaction.reacted,
          count: Math.max(0, reaction.count + (reaction.reacted ? -1 : 1)),
        } : reaction) ?? starterReactions.map((reaction) => ({ ...reaction })),
      },
    }));
  }

  if (items.length === 0) {
    return <p className="activity-feed-empty">{emptyMessage}</p>;
  }

  return (
    <div className="activity-feed-wrapper">
      {onItemsChange && (
        <form className="activity-composer" onSubmit={submitPost}>
          <label className="activity-composer-field">
            <span>What are you sharing?</span>
            <textarea value={composerBody} onChange={(event) => setComposerBody(event.target.value)} placeholder="Write an update, mention teammates with @, and add context…" />
          </label>
          {suggestions.length > 0 && (
            <div className="comment-mentions activity-composer-mentions" role="listbox" aria-label="Mention suggestions">
              {suggestions.map((user) => (
                <button key={user.id} type="button" role="option" aria-selected="false" onClick={() => setComposerBody((value) => value.replace(/@[\w.-]*$/, `@${user.name.replace(/ /g, '')} `))}>
                  @{user.name.replace(/ /g, '')}
                </button>
              ))}
            </div>
          )}
          <div className="activity-composer-grid">
            <label className="activity-composer-field">
              <span>Location</span>
              <input value={composerLocation} onChange={(event) => setComposerLocation(event.target.value)} placeholder="Add a location" />
            </label>
            <label className="activity-composer-field">
              <span>Media URL</span>
              <input value={composerMedia} onChange={(event) => setComposerMedia(event.target.value)} placeholder="Paste an image URL" />
            </label>
          </div>
          <div className="activity-composer-actions">
            <p className="activity-composer-hint">Tag teammates, add media, or pin a location.</p>
            <button className="button button-call-to-action button-small" type="submit">Publish</button>
          </div>
        </form>
      )}
      <ol className="activity-feed" aria-label={ariaLabel}>
        {items.map((item) => {
          const body = (
            <>
              <div className="activity-heading">
                <span><strong>{item.actor.name}</strong> {item.action}</span>
                <time dateTime={item.dateTime}>{item.timestamp}</time>
              </div>
              {item.post ? (
                <div className="activity-post-card">
                  {item.post.body ? <p className="activity-post-text"><MentionText text={item.post.body} /></p> : null}
                  {item.post.location ? <p className="activity-post-location">📍 {item.post.location}</p> : null}
                  {item.post.media?.length ? (
                    <div className="activity-post-media">
                      {item.post.media.map((mediaUrl) => <img key={mediaUrl} src={mediaUrl} alt="Attached media" />)}
                    </div>
                  ) : null}
                  {item.post.mentions?.length ? <p className="activity-post-mentions">Tagged: {item.post.mentions.map((mention) => `@${mention}`).join(', ')}</p> : null}
                  {item.post.reactions?.length ? <Reactions reactions={item.post.reactions} onToggle={(reactionId) => toggleReaction(item.id, reactionId)} /> : null}
                  {item.post.comments !== undefined ? (
                    <CommentThread
                      comments={item.post.comments}
                      currentUser={currentUser ?? { id: 'current-user', name: 'You' }}
                      mentionUsers={mentionUsers}
                      onChange={(comments) => updateItem(item.id, (currentItem) => ({
                        ...currentItem,
                        post: {
                          ...currentItem.post,
                          comments,
                        },
                      }))}
                    />
                  ) : null}
                </div>
              ) : item.content ? <div className="activity-content">{item.content}</div> : null}
              {item.metadata && <div className="activity-metadata">{item.metadata}</div>}
            </>
          );

          return (
            <li className={`activity-item activity-${item.tone ?? 'neutral'}`} key={item.id}>
              <span className="activity-marker">
                {item.icon ? <span aria-hidden="true">{item.icon}</span> : <Avatar name={item.actor.name} src={item.actor.avatarUrl} size="small" />}
              </span>
              {item.href ? <a className="activity-body" href={item.href}>{body}</a> : <div className="activity-body">{body}</div>}
            </li>
          );
        })}
      </ol>
      {onLoadMore && (
        <button className="button button-user-action activity-load-more" type="button" onClick={onLoadMore}>
          {loadMoreLabel}
        </button>
      )}
    </div>
  );
}
