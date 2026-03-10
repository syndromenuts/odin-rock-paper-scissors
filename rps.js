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
 * one game of rock paper scissors vs a computer. First to 5 wins
 */
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    const buttons = document.querySelector("#buttons");
    buttons.addEventListener("click", (event) => {
        const humanChoice = event.target.textContent;
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);

        // if one of them reaches 5 points the game is over
        if (humanScore === 5 || computerScore === 5) {
            let winner;
            if (humanScore > computerScore) {
                winner = "Human";
            } else if (computerScore > humanScore) {
                winner = "Computer";
            } else {
                console.log("IMPOSSIBLE")
            }

            // result message
            const result = document.querySelector("#result");
            const finalResult = document.createElement("p");
            finalResult.textContent = `${winner} wins`;
            result.after(finalResult);

            buttons.remove();
        }
    })

    /*
    * Play one round of rock, paper, scissors by outputing a message indicating win, lose,
    * or tie and incrementing the scores accordingly
    */
    function playRound(humanChoice, computerChoice) {
        let lowerHumanChoice = humanChoice.toLowerCase();
        let lowerComputerChoice = computerChoice.toLowerCase();

        const result = document.querySelector("#result");
        if (lowerHumanChoice === lowerComputerChoice) {
            result.textContent = `Tie. You chose ${lowerHumanChoice}. Computer chose ${lowerComputerChoice}`;
        } else if ((lowerHumanChoice === "rock" && lowerComputerChoice === "scissors")
            || (lowerHumanChoice === "paper" && lowerComputerChoice === "rock")
            || (lowerHumanChoice === "scissors" && lowerComputerChoice === "paper")) {
            result.textContent = `You win! You chose ${lowerHumanChoice}. Computer chose ${lowerComputerChoice}`;
            humanScore++;
        } else if ((lowerHumanChoice === "rock" && lowerComputerChoice === "paper")
            || (lowerHumanChoice === "paper" && lowerComputerChoice === "scissors")
            || (lowerHumanChoice === "scissors" && lowerComputerChoice === "rock")) {
            result.textContent = `You lose. You chose ${lowerHumanChoice}. Computer chose ${lowerComputerChoice}`;
            computerScore++;
        } else {
            // Should be impossible
            console.log("IMPOSSIBLE")
        }

        const runningScore = document.querySelector("#running-score");
        runningScore.textContent = `Human: ${humanScore}, Computer: ${computerScore}`;
    }
}

playGame();