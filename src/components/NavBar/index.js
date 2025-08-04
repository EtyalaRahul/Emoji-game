import './index.css'

const NavBar = props => {
  const {score, topScore, showScore} = props

  return (
    <nav className="nav-bar">
      <div className="nav-logo">
        <img
          src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
          alt="emoji logo"
          className="logo-img"
        />
        <h1 className="logo-text">Emoji Game</h1>
      </div>
      {showScore && (
        <div className="scores">
          <p className="score">Score: {score}</p>
          <p className="score">Top Score: {topScore}</p>
        </div>
      )}
    </nav>
  )
}

export default NavBar
