import { useState, useEffect } from 'react'
import PollQuestion from './components/PollQuestion'
import PollOption from './components/PollOption'
import VoteResults from './components/VoteResults'
import './App.css'

const POLL_DATA = {
  question: "What's the best programming language?",
  options: [
    { id: 1, text: 'JavaScript', votes: 42 },
    { id: 2, text: 'Python', votes: 38 },
    { id: 3, text: 'Rust', votes: 25 },
    { id: 4, text: 'Go', votes: 18 },
  ],
}

const STORAGE_KEY = 'quickpoll_vote'

function App() {
  const [pollData, setPollData] = useState(() => {
    const saved = localStorage.getItem('quickpoll_data')
    return saved ? JSON.parse(saved) : POLL_DATA
  })

  const [hasVoted, setHasVoted] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) !== null
  })

  const [selectedOption, setSelectedOption] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? parseInt(saved, 10) : null
  })

  useEffect(() => {
    localStorage.setItem('quickpoll_data', JSON.stringify(pollData))
  }, [pollData])

  const totalVotes = pollData.options.reduce((sum, opt) => sum + opt.votes, 0)

  const handleVote = (optionId) => {
    if (hasVoted) return

    setPollData((prev) => ({
      ...prev,
      options: prev.options.map((opt) =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      ),
    }))

    localStorage.setItem(STORAGE_KEY, optionId.toString())
    setSelectedOption(optionId)
    setHasVoted(true)
  }

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem('quickpoll_data')
    setPollData(POLL_DATA)
    setHasVoted(false)
    setSelectedOption(null)
  }

  return (
    <div className="app">
      <div className="poll-container">
        <div className="poll-header">
          <h1 className="poll-title">QuickPoll</h1>
          <span className="poll-badge">Live</span>
        </div>

        <PollQuestion question={pollData.question} />

        <div className="options-container">
          {pollData.options.map((option) => (
            <PollOption
              key={option.id}
              option={option}
              totalVotes={totalVotes}
              hasVoted={hasVoted}
              isSelected={selectedOption === option.id}
              onVote={handleVote}
            />
          ))}
        </div>

        <VoteResults totalVotes={totalVotes} hasVoted={hasVoted} />

        {hasVoted && (
          <button className="reset-button" onClick={handleReset}>
            Reset Vote
          </button>
        )}
      </div>
    </div>
  )
}

export default App
