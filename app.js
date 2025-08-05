// ____Timeout_function_______
// function hello() {
//     console.log("Hello");
// }
// setTimeout(hello,10000);

// ___OneArray_Function____
// setTimeout(() => {
//     console.log("Hello World");
// },10000);

// _____Callback_Function______
// function Sum(a,b){
//     calculate(a,b);
//     calculator(a,b);
// }
// function calculate(a,b){
//     setTimeout(()=>{
//         console.log("The sum is",a+b);
//     },5000);
// }
// function calculator(a,b){
//     console.log("The substraction is",a-b);
// }
// Sum(3,98);

// ___Callback_with_SetTimeout_________
// function getData(dataId,getNextData){
//     //2s
//     setTimeout(()=>{
//         console.log("data=",dataId);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }
//Callback hell
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3);
//     });
// });

// ____Promise______
// let promise = new Promise((resolve,reject) => {
//     console.log("Order confirmed");
//     //resolve("Order Delivered");
//     reject("Order cant deliver due to some unknown issues.");
// });

// function getData(dataId, getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("Data=",dataId);
//             resolve("Success");
//             if(getNextData){
//                 getNextData();
//             }
//         },5000);
//     });
// }

// const getPromise = () => {
//     return new Promise((resolve,reject) => {
//         console.log("I am a Promise");
//         // resolve("Success");
//         reject("Error");
//     });
// };

// let promise = getPromise();
// promise.then((res) =>{
//     console.log("Promise Fulfilled",res);
// });

// promise.catch((err) =>{
//     console.log("Promise Rejected",err);
// });

// ________Promises_chaining__________
// function asyncFunc() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             console.log("Somedata1");
//             resolve("Success");
//         }, 3000);
//     });
// }
// function asyncFunc2() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             console.log("Somedata2");
//             resolve("Success");
//         }, 3000);
//     });
// }
// console.log("Fetching Data1");
// let p1 = asyncFunc();
// p1.then((res) =>{
//     console.log(res);
//     console.log("Fetching Data2");
// let p2 = asyncFunc2();
// p2.then((res) =>{
//     console.log(res);
// });
// });

// ______Async-Await_________
// async function hello(){
//     console.log("Hello");
//     await api();
// }
// function api(){
//     return new Promise((resolve,reject) =>{
//         setTimeout(() => {
//             console.log("Weather Data");
//             resolve(200);
//         }, 2000);
//     });
// }

// _______IIFE__________
// (async function (){
//     console.log("Hello");
//     await api();
// })();