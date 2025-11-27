import './VoteResults.css'

function VoteResults({ totalVotes, hasVoted }) {
  return (
    <div className="vote-results">
      <div className="results-info">
        <span className="vote-count">
          {totalVotes.toLocaleString()} {totalVotes === 1 ? 'vote' : 'votes'}
        </span>
        {!hasVoted && (
          <span className="vote-prompt">Click an option to vote</span>
        )}
        {hasVoted && (
          <span className="vote-thanks">Thanks for voting!</span>
        )}
      </div>
    </div>
  )
}

export default VoteResults
