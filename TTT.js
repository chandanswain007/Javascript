let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#rst"); 
let newgame = document.querySelector("#new");
let msgc = document.querySelector(".msg-container");
let turnO = true;

const arr = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach((box) => {
    box.addEventListener("click" , () => {
        if (turnO) {
            box.innerHTML = "O";
            turnO = false;
        } else {
            box.innerHTML = "X";
            turnO = true;
        }
        box.disabled = true;
        checkwinner();
    });
});

const boxdisable = () =>{
    for(let box of boxes){
        box.disabled = true;
    }
};

const enablebox = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerHTML = "";
    }
};

const resetGame = () => {
    turnO = true;
    enablebox();
    document.querySelector('.msg-container').classList.add('hide');
};

const showWinner = (winner) => {
    msgc.innerHTML = `Congratulations, Winner is ${winner}`;
if (winner) {
    document.querySelector('.msg-container').classList.remove('hide');
}

    boxdisable();
};

// const showTie = (winner) => {
//     msgc.innerHTML = `Ooo MATCH DRWAN`;
// if (winner) {
//     document.querySelector('.msg-container').classList.remove('hide');
// }

//     boxdisable();
// };

const checkwinner = () => {
    for (let a of arr){
        let pos1val = boxes[a[0]].innerHTML;
        let pos2val = boxes[a[1]].innerHTML;
        let pos3val = boxes[a[2]].innerHTML;

        if (pos1val !== "" && pos2val !== "" && pos3val !== ""){
            if (pos1val === pos2val && pos2val === pos3val){
                console.log("Winner",pos1val);
                showWinner(pos1val);
            }
        }
    }
};

newgame.addEventListener("click", resetGame);
reset.addEventListener("click",resetGame);
