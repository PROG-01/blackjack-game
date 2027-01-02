import './App.css'
import { createShuffledDeck, drawCards} from './services/deckApi'
import { calculateScore } from './utils/blackjack'
import { useState } from 'react'

function App() {

  const [count, setCount] = useState(4)
  let playerHand = []
  let dealerHand = []

  async function handleStartGame(){
    const shuffleDeck = await createShuffledDeck()
    const deckId = shuffleDeck.deck_id

    const cards = await drawCards(deckId, count) 

    playerHand = cards.cards.slice(0, 2)
    dealerHand = cards.cards.slice(2, 4)

    const playerScore = calculateScore(playerHand)
    const dealerScore = calculateScore(dealerHand)

    console.log(cards.cards)
    console.log(playerHand)
    console.log(dealerHand)
    console.log(`Player: ${playerScore}`, `Dealer: ${dealerScore}`)
  }

  return (
    <>
        <button onClick={handleStartGame}>click</button>
    </>
  )
}

export default App
