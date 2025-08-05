//condtional statements------------------------->
// let a = prompt("Enter a number:");
// if (a%5 === 0){
//     console.log(a,"is a multiple of 5");
// }
// else{
//     console.log(a,"is not a multiple of 5");
// }

//Find grade using conditional statements---------->
// let g = prompt("Enter your score");
// if (g>=80 && g<=100){
//     console.log(g,"A grade");
// }
// else if (g>=70 && g<90){
//     console.log(g,"B grade");
// }
// else if (g>=60 && g<70){
//     console.log(g,"C grade");
// }
// else if (g>=50 && g<60){
//     console.log(g,"D grade");
// }
// else{
//     console.log(g,"F grade");
// }

//For loop ---------------------------->
// for(let i = 0; i<=100; i++)
// {
//     if(i%2===0)
//     {
//         console.log(i);
//     }
// }

//Guess the number-------------------->
// for(let gm=25;gm<=1000;gm++)
// {
//     let a = prompt("Guess the number");
//     if(a==gm)
//     {
//         break;
//     }
//     console.log("Guess is correct");
// }

//Userid generator--------------------->
// let a = prompt("Enter your name without spaces:");
// console.log("Username:-","@" +a + a.length);

//Printing array using for loop-------------->
// let arr = [12,13,1,2,3,3];
// for(let i=0; i<arr.length; i++)
// {
//     console.log(arr[i]);
// }

//Sum and Average of array values using For-of loop------------->
// let arr = [85,97,44,37,76,60];
// let sum=0;
// for(m of arr)
// {
//     sum += m;
// }
// console.log("The average marks of entire class is :",sum/arr.length);

//10% Discount on prices of multiple items----------------->
// let prices = [250,645,300,900,50];
// for(let i=0; i<prices.length; i++)
// {
//     var x = prices[i];
//     var temp = (x*10)/100;
//     prices[i]= x-temp;
// }
// console.log("after applying the final offer :");
// for(let i=0; i<prices.length; i++)
// {
//     console.log(prices[i]);
// }

//deleting element from the last of the array-------->
// prices.pop();
// console.log(prices);

//Array methods (shift,splice,push)-------------->
// let arr = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
// arr.shift();
// console.log(arr);
// arr.splice(1,1,"Ola");
// console.log(arr);
// arr.push("Amazon");
// console.log(arr);

//Counting vowels from the string using for-of loop in a function----------->
// function vowel(s)
// {
    // let count=0;
    // for(const i of s)
    // {
    //     console.log(i);
    //     if(i=="a" || i=="e" || i=="i" || i=="o" || i=="u" || i=="A" || i=="E" || i=="I" || i=="O" || i=="U")
    //     {
    //         count++ ;
    //     }
    // }
    //  console.log("The number of vowels in the string is:",count);
// }

//Counting vowels from the string using for-of loop in arrow function----------->
// const arrows = (s) =>
// {
//     let count=0;
//     for(const i of s)
//     {
//         if(i=="a" || i=="e" || i=="i" || i=="o" || i=="u" || i=="A" || i=="E" || i=="I" || i=="O" || i=="U")
//         {
//             count++ ;
//         }
//     }
//      console.log("The number of vowels in the string is:",count);
// }

//For-each loop having arrow function as argument -------->
// let arr = [1,2,3,45,5,56];
// arr.forEach((arr)=>{
//     console.log(arr**2);
// });

//Filter function of array--------------->
// let arr = [78,89,90,95,77,87,78,67,76,93];
// let x = arr.filter((val) =>{
//     return val >= 90;
// });
// console.log(x);

//inputing n number of element in a n sized array------>
// let n = prompt("Enter a number");
// let arr = [];
// for(let i=0; i<n; i++)
// {
//     arr[i]=i+1;
// }

//Reduce function of array to get sum of all elements------------->
// let sum = arr.reduce((res,cur) => {
//     return res+cur;
// });
// console.log("sum=",sum);

//Product of the array using Reduce fuction---------------->
// let fact = arr.reduce((res,cur)=>{
//     return cur*res;
// });
// console.log("Factorial is=",fact);