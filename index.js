let deckId
let computerScore = 0
let myScore = 0
let roundLimit = 10
let roundsPlayed = 0

const cardsContainer = document.getElementById("cards")
const newDeckBtn = document.getElementById("new-deck")
const drawCardBtn = document.getElementById("draw-cards")
const header = document.getElementById("header")
const remainingText = document.getElementById("remaining")
const computerScoreEl = document.getElementById("computer-score")
const myScoreEl = document.getElementById("my-score")
const roundLimitSelect = document.getElementById("round-limit")
const roundTracker = document.getElementById("round-tracker")

function handleClick() {
    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/")
        .then(res => res.json())
        .then(data => {
            remainingText.textContent = `Remaining cards: ${data.remaining}`
            deckId = data.deck_id

            roundLimit = Number(roundLimitSelect.value)
            roundsPlayed = 0
            computerScore = 0
            myScore = 0
            computerScoreEl.textContent = "CPU: 0"
            myScoreEl.textContent = "YOU: 0"
            roundTracker.textContent = `ROUND 0/${roundLimit === 999 ? "DECK" : roundLimit}`
            header.textContent = "WAR.EXE"
            header.classList.remove("war")
            drawCardBtn.disabled = false
        })
}

newDeckBtn.addEventListener("click", handleClick)

drawCardBtn.addEventListener("click", () => {
    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
        .then(res => res.json())
        .then(data => {
            remainingText.textContent = `Remaining cards: ${data.remaining}`
            cardsContainer.children[0].innerHTML = `
                <img src=${data.cards[0].image} class="card" />
            `
            cardsContainer.children[1].innerHTML = `
                <img src=${data.cards[1].image} class="card" />
            `
            const winnerText = determineCardWinner(data.cards[0], data.cards[1])
            header.textContent = winnerText
            header.classList.toggle("war", winnerText === "War!")

            roundsPlayed++
            roundTracker.textContent = `ROUND ${roundsPlayed}/${roundLimit === 999 ? "DECK" : roundLimit}`

            if (data.remaining === 0 || roundsPlayed >= roundLimit) {
                drawCardBtn.disabled = true
                if (computerScore > myScore) {
                    header.textContent = "GAME OVER - CPU WINS!"
                } else if (myScore > computerScore) {
                    header.textContent = "GAME OVER - YOU WIN!"
                } else {
                    header.textContent = "GAME OVER - TIE!"
                }
                header.classList.remove("war")
            }
        })
})

function determineCardWinner(card1, card2) {
    const valueOptions = ["2", "3", "4", "5", "6", "7", "8", "9",
    "10", "JACK", "QUEEN", "KING", "ACE"]
    const card1ValueIndex = valueOptions.indexOf(card1.value)
    const card2ValueIndex = valueOptions.indexOf(card2.value)

    if (card1ValueIndex > card2ValueIndex) {
        computerScore++
        computerScoreEl.textContent = `CPU: ${computerScore}`
        return "Computer wins!"
    } else if (card1ValueIndex < card2ValueIndex) {
        myScore++
        myScoreEl.textContent = `YOU: ${myScore}`
        return "You win!"
    } else {
        return "War!"
    }
}
