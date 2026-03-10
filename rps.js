/*
 * Choose a random option from rock, paper, or scissors
 */
function getComputerChoice() {
    let rand0To1 = Math.random();
    let rand0To3 = rand0To1 * 3;
    let randInt0To3 = Math.floor(rand0To3);

    if (randInt0To3 === 0) {
        return "rock";
    } else if (randInt0To3 === 1) {
        return "paper";
    } else if (randInt0To3 === 2) {
        return "scissors"
    } else {
        // Should be impossible
        return "IMPOSSIBLE"
    }
}

/*
 * Get the user input with the assumption that it is either rock, paper, or scissors
 */
function getHumanChoice() {
    let input = prompt("Choose rock, paper, or scissors");
    return input;
}

/*
 * Make score variables
 * Have loop that loops exactly 5 times
 *   Get the human choice and the computer choice
 *   play the round using playRound and the choices
 * Define playRound
 */
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    const buttons = document.querySelector("#buttons");

    buttons.addEventListener("click", (event) => {
        const humanChoice = event.target.textContent;
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    })
    
    console.log(`Final score: Human ${humanScore}, Computer ${computerScore}`);
    let winner;
    if (humanScore > computerScore) {
        winner = "Human";
    } else if (computerScore > humanScore) {
        winner = "Computer";
    } else {
        winner = "Tie";
    }

    // result message
    if (winner === "Tie") {
        console.log("Tie")
    } else {
        console.log(`${winner} wins`);
    }

    /*
    * Play one round of rock, paper, scissors by outputing a message indicating win, lose,
    * or tie and incrementing the scores accordingly
    */
    function playRound(humanChoice, computerChoice) {
        let lowerHumanChoice = humanChoice.toLowerCase();
        let lowerComputerChoice = computerChoice.toLowerCase();

        const result = document.querySelector("#result");
        if (lowerHumanChoice === lowerComputerChoice) {
            result.textContent = `Tie. You chose ${lowerHumanChoice} and computer chose ${lowerComputerChoice} as well`;
        } else if ((lowerHumanChoice === "rock" && lowerComputerChoice === "scissors")
            || (lowerHumanChoice === "paper" && lowerComputerChoice === "rock")
            || (lowerHumanChoice === "scissors" && lowerComputerChoice === "paper")) {
            result.textContent = `You win! ${lowerHumanChoice} beats ${lowerComputerChoice}`;
            humanScore++;
        } else if ((lowerHumanChoice === "rock" && lowerComputerChoice === "paper")
            || (lowerHumanChoice === "paper" && lowerComputerChoice === "scissors")
            || (lowerHumanChoice === "scissors" && lowerComputerChoice === "rock")) {
            result.textContent = `You lose. ${lowerHumanChoice} loses to ${lowerComputerChoice}`;
            computerScore++;
        } else {
            // Should be impossible
            console.log("IMPOSSIBLE")
        }

        const runningScore = document.querySelector("#running-score");
        runningScore.textContent = `Your score: ${humanScore}, Computer score: ${computerScore}`;
    }
}

playGame();