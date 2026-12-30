import './App.css'
import { createShuffledDeck, drawCards} from './services/deckApi'

function App() {

  async function handleTestDeck(){
    try {
      const data = await createShuffledDeck()
      const deckId = data.deck_id

      const cards = await drawCards(deckId)

      console.log(cards)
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
