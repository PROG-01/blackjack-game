export async function createShuffledDeck() {
    const response = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1')

    if (!response.ok){
        throw new Error('request failed')
    }

    const data = await response.json()
    
    return data
} 

export async function drawCards(deckId) {
    const response = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=2`)

    if (!response.ok){
        throw new Error('request failed')
    }

    const data = await response.json()

    return data
}