export async function createShuffledDeck() {
    const response = await fetch('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1')

    if (!response.ok){
        throw new Error('Request failed')
    }

    const data = await response.json()
    return data
} 

export async function drawCards(deckId, count) {
    const response = await fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=${count}`)

    if (!response.ok){
        throw new Error('Request failed')
    }

    const data = await response.json()
    return data
}