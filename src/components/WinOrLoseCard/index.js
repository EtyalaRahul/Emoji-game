import './index.css'

const WinOrLoseCard = props => {
  const {isWon, score, total, onClickPlayAgain} = props
  const imgUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const resultText = isWon ? 'You Won' : 'You Lose'
  const scoreLabel = isWon ? 'Best Score' : 'Score'

  return (
    <div className="win-lose-card">
      <div className="score-info">
        <h1 className="result">{resultText}</h1>
        <p className="score-label">{scoreLabel}</p>
        <p className="score-value">
          {score}/{total}
        </p>
        <button className="play-again-btn" onClick={onClickPlayAgain}>
          Play Again
        </button>
      </div>
      <img src={imgUrl} alt="win or lose" className="result-img" />
    </div>
  )
}

export default WinOrLoseCard
