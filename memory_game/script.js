// Greek Alphabets
const symbols = ['α','β','γ','δ','ε','ζ','η','θ'];
let cards = [...symbols, ...symbols]; // duplicate pairs


// Shuffle Cards
cards.sort(() => 0.5 - Math.random());


// Game State Variables
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 100;
const scoreDisplay = document.getElementById("score");
const board = document.getElementById("gameBoard");


// Create Cards Dynamically
cards.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.innerText = "?";

    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
});


// Flip Logic
function flipCard(card) {
    if (lockBoard || card.classList.contains("flipped")) return;

    card.classList.add("flipped");
    card.innerText = card.dataset.symbol;

    if (!firstCard) {
        firstCard = card;
        return;
    }

    secondCard = card;
    checkMatch();
}


// Match Check + Scoring
function checkMatch() {
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        resetTurn();
        checkGameOver();
    } else {
        score -= 4;
        scoreDisplay.innerText = score;

        lockBoard = true;
        setTimeout(() => {
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            firstCard.innerText = "?";
            secondCard.innerText = "?";
            resetTurn();
        }, 1000);

        if (score <= 0) {
            alert("Game Over! Score reached 0.");
        }
    }
}


// Reset Turn
function resetTurn() {
    [firstCard, secondCard, lockBoard] = [null, null, false];
}


// End Game Check
function checkGameOver() {
    const matchedCards = document.querySelectorAll(".matched");
    if (matchedCards.length === cards.length) {
        alert("Congratulations! You matched all cards 🎉");
    }
}

