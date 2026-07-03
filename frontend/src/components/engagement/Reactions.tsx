export interface Reaction { id: string; emoji: string; label: string; count: number; reacted?: boolean; }
export function Reactions({ reactions, onToggle }: { reactions: readonly Reaction[]; onToggle: (id: string) => void }) {
  return <div className="reaction-bar" aria-label="Reactions">{reactions.map((reaction) => <button type="button" className={reaction.reacted ? 'is-active' : ''} aria-pressed={reaction.reacted} aria-label={`${reaction.label}, ${reaction.count}`} onClick={() => onToggle(reaction.id)} key={reaction.id}><span aria-hidden="true">{reaction.emoji}</span><span>{reaction.count}</span></button>)}</div>;
}
