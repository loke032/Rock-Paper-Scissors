let h_score = 0
let c_score = 0
function getcomputer() {
    let promp = Math.floor(Math.random() * 3 + 1)
    let choise = ""
    if (promp === 1 ) {
        choise = "rock"
    } else if (promp === 2) {
        choise = "paper"
    } else if (promp === 3) {
        choise = "scissors"
    }
    return choise
}

function round() {
        let promp = Number(prompt("please choose rock=type 1, paper=type 2 or scissors=type 3: "))
        
        let choise = ""
        if (promp === 1) {
            choise = "rock"
        } else if (promp === 2) {
            choise = "paper"
        } else if (promp === 3) {
            choise = "scissors"
        } else {
            console.log("Invalid input please try again!")
            return round()
        }

        console.log("Computer playing...\n")

        let c_choise = getcomputer()

        console.log(`Computer: ${c_choise}!\n`)

        if (choise === c_choise) {
            console.log("Draw!")
        } else if (
            (choise === "rock" && c_choise === "scissors") ||
            (choise === "paper" && c_choise === "rock") ||
            (choise === "scissors" && c_choise === "paper")
        ){
            h_score++
            console.log(`You won! Score Human: ${h_score} Computer: ${c_score}\n`)
        } else {
            c_score++
            console.log(`Computer wins! Score Human: ${h_score} Computer: ${c_score}\n`)
        }

        if (h_score === 5) {
            console.log("Congratulations! You have beaten the computer in a round of rock, paper, scissors first to five. Final score Human: " + h_score + " Computer: " + c_score)
            let answer = prompt("Would you like to beat the computer 2 times in a row? Type anything for yes:")
            if (answer) {
                playgame()
            }
        } else if (c_score === 5) {
            console.log(`The computer has bested you! You have lost. Final score Human: ${h_score} Computer: ${c_score}`)
            let answer = prompt("Would you like to get your revenge? Type anything for yes:")
            if (answer) {
                playgame()
            }
        } else {
            setTimeout(round, 1000);
            console.log("Next round!");
            
        }

    }

function playgame() {
    h_score = 0
    c_score = 0
    console.log("Hello! You will play rock, paper scissors against the computer. Its a game of first to 5 wins. Good luck!\n")
    
    

    setTimeout(round, 8000);
    

}

playgame()