import { useState, useEffect } from 'react'
import './PollOption.css'

function PollOption({ option, totalVotes, hasVoted, isSelected, onVote }) {
  const [animatedPercentage, setAnimatedPercentage] = useState(0)
  const percentage = totalVotes > 0 ? (option.votes / totalVotes) * 100 : 0

  useEffect(() => {
    if (hasVoted) {
      const timer = setTimeout(() => {
        setAnimatedPercentage(percentage)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [hasVoted, percentage])

  const handleClick = () => {
    if (!hasVoted) {
      onVote(option.id)
    }
  }

  return (
    <button
      className={`poll-option ${hasVoted ? 'voted' : ''} ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
      disabled={hasVoted}
    >
      <div
        className="progress-bar"
        style={{ width: hasVoted ? `${animatedPercentage}%` : '0%' }}
      />
      <div className="option-content">
        <span className="option-text">{option.text}</span>
        {hasVoted && (
          <span className="option-percentage">{Math.round(percentage)}%</span>
        )}
      </div>
      {isSelected && <span className="checkmark">✓</span>}
    </button>
  )
}

export default PollOption
