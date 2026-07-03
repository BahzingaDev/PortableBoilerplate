interface VotingProps { score: number; vote: -1 | 0 | 1; onVote: (vote: -1 | 0 | 1) => void; }
export function Voting({ score, vote, onVote }: VotingProps) {
  return <div className="voting-control" aria-label="Vote"><button type="button" className={vote === 1 ? 'is-active' : ''} aria-pressed={vote === 1} aria-label="Upvote" onClick={() => onVote(vote === 1 ? 0 : 1)}>▲</button><output aria-live="polite">{score}</output><button type="button" className={vote === -1 ? 'is-active' : ''} aria-pressed={vote === -1} aria-label="Downvote" onClick={() => onVote(vote === -1 ? 0 : -1)}>▼</button></div>;
}
