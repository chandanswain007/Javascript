// let bt = document.createElement("button");
// bt.innerText = "click me";
// bt.style.backgroundColor = "red";
// bt.style.color = "white";
// let bd = document.querySelector("body");
// bd.prepend(bt);

// let a = document.querySelector("p");
// console.dir(a);
// let b = a.getAttribute("Myclass");
// console.log(b);
// a.setAttribute("Myclass","newclass");

let currmode = "white";
let b = document.querySelector("body");
let a = document.querySelector("button");
a.onclick = () =>{
    if(currmode === "white")
    {
        currmode = "dark";
    b.style.backgroundColor = "black";
    a.style.color = "red";
    }
    else
    {
        currmode = "white";
    b.style.backgroundColor = "white";
    a.style.color = "green";
    }
}
