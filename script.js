function getComputerChoice() {
    let res = Math.random()
    if (res < 0.33) {
        return "Rock"
    } else if (res < 0.66) {
        return "Scissor"
    } else {
        return "Paper"
    }
}

function getHumanChoice() {
    return prompt("Choose between Rock, Paper or Scissor")
}

console.log(getComputerChoice())
console.log(getHumanChoice())