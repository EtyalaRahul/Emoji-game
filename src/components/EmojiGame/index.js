import {Component} from 'react'
import './index.css'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    topScore: 0,
    isGameOver: false,
    isWon: false,
  }

  shuffleEmojis = emojisList => emojisList.sort(() => Math.random() - 0.5)

  onEmojiClick = id => {
    const {clickedEmojis} = this.state
    const {emojisList} = this.props

    if (clickedEmojis.includes(id)) {
      this.setState({isGameOver: true, isWon: false})
    } else {
      const newClickedEmojis = [...clickedEmojis, id]

      if (newClickedEmojis.length === emojisList.length) {
        this.setState(prev => ({
          clickedEmojis: newClickedEmojis,
          isGameOver: true,
          isWon: true,
          topScore: emojisList.length,
        }))
      } else {
        this.setState({clickedEmojis: newClickedEmojis})
      }
    }
  }

  onPlayAgain = () => {
    this.setState(prev => ({
      clickedEmojis: [],
      isGameOver: false,
      isWon: false,
      topScore: prev.topScore,
    }))
  }

  render() {
    const {emojisList} = this.props
    const {clickedEmojis, topScore, isGameOver, isWon} = this.state

    return (
      <div className="emoji-game-bg">
        <NavBar
          score={clickedEmojis.length}
          topScore={topScore}
          showScore={!isGameOver}
        />
        <div className="emoji-game-body">
          {isGameOver ? (
            <WinOrLoseCard
              isWon={isWon}
              score={clickedEmojis.length}
              total={emojisList.length}
              onClickPlayAgain={this.onPlayAgain}
            />
          ) : (
            <ul className="emojis-list">
              {this.shuffleEmojis(emojisList).map(emoji => (
                <EmojiCard
                  key={emoji.id}
                  emojiDetails={emoji}
                  onClickEmoji={this.onEmojiClick}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
