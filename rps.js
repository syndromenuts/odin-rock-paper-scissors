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

const humanScore = 0;
const computerScore = 0;