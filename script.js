console.log("Write 'play' to other round");

function getComputerChoice() {
    let num = Math.random();
    if(num <= 0.32) {
        return "paper";
    }
    if(num <= 0.7) {
        return "rock";
    }
    else {
        return "scissors";
    }
}

function getHumanChoice() {
    let input = prompt("Paper, Scissors or Rock?");
    return input.toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice) {
        console.log(`${humanChoice} X ${computerChoice}`);
        if(humanChoice == 'paper' && computerChoice == 'rock') {
            humanScore++
            console.log('You won, paper beats rock!');
        }
        if(humanChoice == 'scissors' && computerChoice == 'rock') {
            computerScore++
            console.log('You lose, scissors beats rock');
        }
        if (humanChoice == 'scissors' && computerChoice == 'scissors') {
            console.log('Draw');
        }
        if (humanChoice == 'rock' && computerChoice == 'rock') {
            console.log('Draw');
        }
        if(humanChoice == 'paper' && computerChoice == 'paper') {
            console.log('Draw');
        }
        if(humanChoice == 'scissors' && computerChoice == 'paper') {
            humanScore++
            console.log('You won, scissors beats paper');
        }
        if(humanChoice == 'rock' && computerChoice == 'paper') {
            computerScore++
            console.log('You lose, rock beats paper');
        }
        if(humanChoice == 'rock' && computerChoice == 'scissors') {
            humanScore++
            console.log('You won, rock beats scissors');
        }
        if(humanChoice == 'paper' && computerChoice == 'scissors') {
            computerScore++
            console.log('You lose, scissors beats paper');
        }
        if(humanChoice == 'scissors' && computerChoice == 'paper') {
            humanScore++
            console.log('You won, scissors beats paper');
        }
    }

    for(let i = 0; i < 5; i++) {
        let humanSelect = getHumanChoice();
        let computerSelect = getComputerChoice();
        playRound(humanSelect, computerSelect);
    }

    console.log(`Your Score: ${humanScore}`);
    console.log(`Computer Score: ${computerScore}`);
}

playGame();