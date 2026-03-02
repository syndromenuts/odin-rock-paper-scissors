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

let humanScore = 0;
let computerScore = 0;

/*
 * Convert both choices to lowercase
 * If they are the same, then output a tie
 * If the human chooses something that beats the computer, output human win and increment humanScore
 * If the human chooses something that loses to the computer, then output computer win and increment computerScore
 * Output the score
 */
function playRound(humanChoice, computerChoice) {
    let lowerHumanChoice = humanChoice.toLowerCase();
    let lowerComputerChoice = computerChoice.toLowerCase();

    if (lowerHumanChoice === lowerComputerChoice) {
        console.log("Tie");
    } else if ((lowerHumanChoice === "rock" && lowerComputerChoice === "scissors")
        || (lowerHumanChoice === "paper" && lowerComputerChoice === "rock")
        || (lowerHumanChoice === "scissors" && lowerComputerChoice === "paper")) {
        console.log(`You win! ${lowerHumanChoice} beats ${lowerComputerChoice}`);
        humanScore++;
    } else if ((lowerHumanChoice === "rock" && lowerComputerChoice === "paper")
        || (lowerHumanChoice === "paper" && lowerComputerChoice === "scissors")
        || (lowerHumanChoice === "scissors" && lowerComputerChoice === "rock")) {
        console.log(`You lose. ${lowerHumanChoice} loses to ${lowerComputerChoice}`)
        computerScore++;
    } else {
        // Should be impossible
        console.log("IMPOSSIBLE")
    }

    console.log(`Your score: ${humanScore}, Computer score: ${computerScore}`);
}

const humanChoice = getHumanChoice();
const computerChoice = getComputerChoice();

playRound(humanChoice, computerChoice);