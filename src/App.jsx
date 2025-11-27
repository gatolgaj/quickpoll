import { useState, useEffect, useCallback } from 'react'
import PollQuestion from './components/PollQuestion'
import PollOption from './components/PollOption'
import VoteResults from './components/VoteResults'
import './App.css'

function Confetti({ isActive }) {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    if (isActive) {
      const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6']
      const newParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
        duration: 1 + Math.random() * 1,
        size: 6 + Math.random() * 8,
        rotation: Math.random() * 360,
      }))
      setParticles(newParticles)

      const timer = setTimeout(() => setParticles([]), 3000)
      return () => clearTimeout(timer)
    }
  }, [isActive])

  if (particles.length === 0) return null

  return (
    <div className="confetti-container">
      {particles.map((p) => (
        <div
          key={p.id}
          className="confetti-particle"
          style={{
            left: `${p.x}%`,
            backgroundColor: p.color,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotation}deg)`,
          }}
        />
      ))}
    </div>
  )
}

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

  const [showConfetti, setShowConfetti] = useState(false)
  const [showThanks, setShowThanks] = useState(false)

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
    setShowConfetti(true)
    setShowThanks(true)

    setTimeout(() => setShowConfetti(false), 3000)
  }

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem('quickpoll_data')
    setPollData(POLL_DATA)
    setHasVoted(false)
    setSelectedOption(null)
    setShowThanks(false)
  }

  return (
    <div className="app">
      <Confetti isActive={showConfetti} />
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

        {showThanks && (
          <div className="thanks-message">
            <span className="thanks-icon">🎉</span>
            Thanks for voting!
          </div>
        )}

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
