export function calculateScore(cards){
    let score = 0;
    let aces = 0;

    for (let i = 0; i < cards.length; i++){

        if (cards[i].value === 'ACE'){
            aces++
            score += 11
        }
        else if (cards[i].value === 'JACK' || cards[i].value === 'QUEEN' || cards[i].value === 'KING'){
            score += 10
        }
        else {
            score +=  Number(cards[i].value)
        }
        
    }

    while (score > 21 && aces > 0){
        score -= 10
        aces--
    }

    return score
}