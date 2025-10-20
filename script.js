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

console.log(getComputerChoice())