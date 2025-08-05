let userScore = 0;
let syScore = 0;

const choices = document.querySelectorAll(".choices");
const msg = document.querySelector("#msg");

const showWinner = (userWin) => {
    if(userWin){
        msg.innerHTML = "You win!!!!!!!!!";
    }
    else{
        msg.innerHTML = "You lose!!!!!!!!!";
    }
}

const drawGame = () => {
    msg.innerHTML = "Draw!!!!!!!!";
}

const getChoice = () =>{
    const opt = ["rock","paper","scissor"];
    const rand = Math.floor(Math.random() * 3);
    return opt[rand];
};

const playGame = (userChoice) => {
    // console.log("Userchoice = ",userChoice);
    const compChoice = getChoice();
    console.log("Computerchoice = ",compChoice);

    if (userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if (userChoice === "rock"){
            //scissors,papers
            userWin = compChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper"){
            //rock,scissor
            userWin = compChoice === "scissor" ? false : true;
        }
        else{
            //rock,paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin);
    }
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        // Retrieve the specific choice from the class name
        const userChoice = choice.classList[0]; // Assuming each choice has only one class
        playGame(userChoice);
    });
});
