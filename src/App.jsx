import './App.css'
import { createShuffledDeck, drawCards} from './services/deckApi'
import { calculateScore } from './utils/blackjack'

function App() {

  async function handleTestDeck(){
    try {
      const data = await createShuffledDeck()
      const deckId = data.deck_id

      const cards = await drawCards(deckId)
      const score = calculateScore(cards.cards)

      console.log(cards)
      console.log(score)
    } 
    catch (error) {
      console.error(error)
    }
  }

  return (
    <>
        <button onClick={handleTestDeck}>click</button>
    </>
  )
}

export default App
