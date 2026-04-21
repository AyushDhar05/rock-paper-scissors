

function getComputerChoice() {
    let computerChoice = Math.floor(3*Math.random() + 1);

    switch(computerChoice) {
        case 1:
            return "rock";
        case 2:
            return "paper";
        case 3:
            return "scissors";
    }

}

function getHumanChoice() {
    let humanChoice = prompt("Pick Rock, Paper, or Scissors!: ");
    return humanChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;      

    function playRound(humanChoice, computerChoice) {
    
        let result;
        
        if (humanChoice == "rock") {
            if (computerChoice == "paper") {
                result = "You lose! Paper beats Rock";
                computerScore++;
            }
            else if (computerChoice == "scissors") {
                result = "You win! Rock beats Scissors";
                humanScore++;
            }
            else {
                result = "It's a Tie!";
            }
        }

        else if (humanChoice == "paper") {
            if (computerChoice == "scissors") {
                result = "You lose! Scissors beat Paper";
                computerScore++;
            }
            else if (computerChoice == "rock") {
                result = "You win! Paper beats Rock";
                humanScore++;
            }
            else {
                result = "It's a Tie!";
            }
        }

        else { // human has scissors
            if (computerChoice == "paper") {
                result = "You win! Scissors beats Paper";
                humanScore++;
            }
            else if (computerChoice == "rock") {
                result = "You lose! Rock beats Scissors";
                computerScore++;
            }
            else {
                result = "It's a Tie!";
            }
        }
        console.log(result);
    }

    for (let i = 1; i< 6; i++) {
        console.log("----- Game: " + i + "--------")
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        console.log("You picked: " + humanChoice.toLowerCase());
        console.log("Computer picked: " + computerChoice);
        playRound(humanChoice.toLowerCase(), computerChoice);

        console.log("Your score: " + humanScore);
        console.log("Computer Score: " + computerScore);

        console.log();

    }

    let winner = humanScore >= computerScore ? "You" : "Computer";

    console.log(winner + " is the winner!");

}

