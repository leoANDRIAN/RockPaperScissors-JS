function getComputerChoice() {
    let res = Math.random()
    if (res < 0.33) {
        return "rock"
    } else if (res < 0.66) {
        return "scissor"
    } else {
        return "paper"
    }
}

function getHumanChoice() {
    return prompt("Choose between Rock, Paper or Scissor")
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase()
    if (humanChoice == "paper") {
        if (computerChoice == "scissor") {
            computerScore++
            console.log("You lose ! scissor beats paper")
        } else if (computerChoice == "rock") {
            humanChoice++
            console.log("You win ! paper beats rock")
        } else {
            console.log("Draw ! both paper")
        }
    }
    else if (humanChoice == "rock") {
        if (computerChoice == "paper") {
            computerScore++
            console.log("You lose ! paper beats rock")
        } else if (computerChoice == "scissor") {
            humanChoice++
            console.log("You win ! rock beats scissor")
        } else {
            console.log("Draw ! both rock")
        }
    }
    else if (humanChoice == "scissor") {
        if (computerChoice == "rock") {
            computerScore++
            console.log("You lose ! rock beats scissor")
        } else if (computerChoice == "paper") {
            humanChoice++
            console.log("You win ! scissor beats paper")
        } else {
            console.log("Draw ! both scissor")
        }
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice())
    }
    if (humanScore > computerScore) {
        console.log(`Human win with ${humanScore} bouts against ${computerScore}`)
    } else if (humanScore < computerScore) {
        console.log(`Computer win with ${computerScore} bouts against ${humanScore}`)
    } else {
        console.log("DRAW")
    }
}

let humanScore = 0
let computerScore = 0

playGame()