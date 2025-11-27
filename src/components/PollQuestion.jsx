import './PollQuestion.css'

function PollQuestion({ question }) {
  return (
    <div className="poll-question">
      <h2 className="question-text">{question}</h2>
    </div>
  )
}

export default PollQuestion
