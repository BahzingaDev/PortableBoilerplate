import { useState } from 'react';
import { Rating } from './Rating';
import { Reactions } from './Reactions';
import type { Reaction } from './Reactions';
import { Voting } from './Voting';

export function EngagementDemo() {
  const [rating, setRating] = useState(4);
  const [vote, setVote] = useState<-1 | 0 | 1>(0);
  const [reactions, setReactions] = useState<Reaction[]>([
    { id: 'like', emoji: '👍', label: 'Like', count: 12 }, { id: 'celebrate', emoji: '🎉', label: 'Celebrate', count: 5 }, { id: 'insightful', emoji: '💡', label: 'Insightful', count: 3 },
  ]);
  return <section className="component-demo" aria-labelledby="engagement-demo-title"><h2 id="engagement-demo-title">Rating, voting, and reactions</h2><div className="engagement-demo-grid"><div><h3>Rating</h3><Rating value={rating} onChange={setRating} /></div><div><h3>Voting</h3><Voting score={28 + vote} vote={vote} onVote={setVote} /></div><div><h3>Reactions</h3><Reactions reactions={reactions} onToggle={(id) => setReactions((current) => current.map((reaction) => reaction.id === id ? { ...reaction, reacted: !reaction.reacted, count: reaction.count + (reaction.reacted ? -1 : 1) } : reaction))} /></div></div></section>;
}
