const URL = "https://catfact.ninja/fact";
let btn = document.querySelector("#button");
let bx = document.querySelector("#box");

btn.addEventListener("click",getData);
async function getData(){
    console.log("Getting Data");
    let response = await fetch(URL);
    console.log(response);
    let data = await response.json();
    console.log(data.fact);
    bx.innerHTML = data.fact;
};