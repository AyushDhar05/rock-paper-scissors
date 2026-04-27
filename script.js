

function getComputerChoice() {
    let computerChoice = Math.floor(3*Math.random() + 1);
    let choice;
    let pic;

    switch(computerChoice) {
        case 1:
            pic = "🪨";
            choice = "rock";
            break;
        case 2:
            pic = "📄";
            choice = "paper";
            break;
        case 3:
            pic = "✂️";
            choice = "scissors";
            break;
    }
    
    const choiceDisplay = document.querySelector(".compChc");
    choiceDisplay.textContent = `Computer chose ${pic}`;
    
    return choice;
}

const btn = document.querySelector(".buttons");
btn.addEventListener("click", roundEval);

const playerScore = document.querySelector(".humScr");
const computerScore = document.querySelector(".compScr");

let playerVal = parseInt(playerScore.textContent.split(": ")[1]) || 0;
let compVal = parseInt(computerScore.textContent.split(": ")[1]) || 0;

const banner = document.querySelector(".texts");

function roundEval(event) {
    let computerChoice = getComputerChoice();
    let humanChoice = event.target.closest('button').id;

    console.log("Computer: " + computerChoice);
    console.log("Player Choice: " + humanChoice);

    let winner = ""; //hum, comp
    let result; 
        
    if (humanChoice == "rock") {
        if (computerChoice == "paper") {
            result = "You lose! Paper beats Rock!";
            winner = "comp";
        }
        else if (computerChoice == "scissors") {
            result = "You win! Rock beats Scissors!";
            winner = "hum";
        }
        else {
            result = "It's a Tie!";
        }
    }

    else if (humanChoice == "paper") {
        if (computerChoice == "scissors") {
            result = "You lose! Scissors beat Paper!";
            winner = "comp";
        }
        else if (computerChoice == "rock") {
            result = "You win! Paper beats Rock!";
            winner = "hum";
        }
        else {
            result = "It's a Tie!";
        }
    }

    else { // human has scissors
        if (computerChoice == "paper") {
            result = "You win! Scissors beats Paper!";
            winner = "hum";
        }
        else if (computerChoice == "rock") {
            result = "You lose! Rock beats Scissors!";
            winner = "comp";
        }
        else {
            result = "It's a Tie!";
        }
    }

    if (winner=="hum") {
        playerVal++;
        playerScore.textContent = `Player Score: ${playerVal}`;
    } 
    else if (winner=="comp") {
        compVal++;
        computerScore.textContent = `Computer Score: ${compVal}`;
    }

    banner.textContent = result;

    if (playerVal == 5) {
        banner.textContent = "You are a WINNER!🏆";
        playerVal = 0;
        playerScore.textContent = `Player Score: ${playerVal}`;
        compVal = 0;
        computerScore.textContent = `Computer Score: ${compVal}`;
    }
    else if (compVal == 5) {
        banner.textContent = "Better Luck Next Time!";
        compVal = 0;
        computerScore.textContent = `Computer Score: ${compVal}`;
        playerVal = 0;
        playerScore.textContent = `Player Score: ${playerVal}`;
    }
}



