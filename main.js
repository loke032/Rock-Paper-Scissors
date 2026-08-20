


const buttons = document.querySelectorAll("#choice")
const results = document.querySelector("#results")
const playAgain = document.querySelector("#playAgain")
let running = true

playAgain.addEventListener("click", () => {
    h_score = 0
    c_score = 0
    results.textContent = ""
    running = true
})

function txt(str) {
    const p = document.createElement("p");
    p.textContent = str;
    results.appendChild(p);
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
            if (running === false) {
                return
            }
            results.textContent = ""
            let choise = button.textContent.toLowerCase()
            round(choise)
    })
})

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

function round(choise) {
        
   

        let c_choise = getcomputer()

        txt(`You chose: ${choise}`)

        txt(`Computer chose: ${c_choise}`)

        if (choise === c_choise) {
            txt("Draw!")
        } else if (
            (choise === "rock" && c_choise === "scissors") ||
            (choise === "paper" && c_choise === "rock") ||
            (choise === "scissors" && c_choise === "paper")
        ){
            h_score++
            txt(`You won! Score Human: ${h_score} Computer: ${c_score}\n`)
        } else {
            c_score++
            txt(`Computer wins! Score Human: ${h_score} Computer: ${c_score}\n`)
        }

        if (h_score === 5) {
            txt(`Congratulations! Final score Human: ${h_score} Computer: ${c_score}`)
            running = false

        } else if (c_score === 5) {
            txt(`You have lost! Final score Human: ${h_score} Computer: ${c_score}`)
            running = false
            
        }



}



