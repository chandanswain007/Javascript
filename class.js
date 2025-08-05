// const student = {
//     name:"chandan",
//     mark:99,
//     printMarks : function () {
//         console.log("marks =",this.mark);
//     },
// };

// ______class________
// class ToyotaCar {
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }
//     setBrand(brand){
//         this.brandName = brand;
//     }
// }

// let fortuner = new ToyotaCar();
// fortuner.setBrand("fortuner");
// let lexus = new ToyotaCar();
// lexus.setBrand("lexus");

// _______constructor_______
// class ToyotaCar {
//     constructor(){
//         console.log("Creating new object");
//     }
// }
// let obj = new ToyotaCar();

// ______inheritance_______
// class Parent {
//     hello(){
//         console.log("Hello Parent");
//     }
// }
// class Child extends Parent {

// }
// let obj = new Child();

// _________super() constructor_______
// class Dad{
//     constructor(){
//         this.name = name;
//         console.log("Name= ",name);
//         console.log("Parent Constructor");
//     }
// }
// class Son extends Dad{
//     constructor(name){
//         super(name);
//         console.log("Child Constructor");
//     }
// }
// let obj = new Son("Chandan");

// class user {
//     constructor(name,email){
//         this.name = name;
//         this.email = email;
//     }
//     viewData() {
//         console.log("Name= ", this.name);
//         console.log("Email= ", this.email);
//     }
// }

// let obj = new user("cnu","cnu32@gamil.com");
// obj.viewData();


// class User{
//     constructor(name,email){
//                 this.name = name;
//                 this.email = email;
//             }
//             viewData() {
//                 console.log("Name= ", this.name);
//                 console.log("Email= ", this.email);
//             }
// }
// class Admin extends User{
//     editData(){
//         console.log("Updated");
//     }
// }
// let obj = new Admin("Akil","Akil@gamil.com");


// _______ErrorHandling_______
// let a = 5;
// let b = 6;
// console.log("a+b= ",a+b);
// try{
//     console.log("a+b= ",a+c);
// }catch(err){
//     console.log(err);
// }

// console.log("a+b= ",a+c);

// console.log("a+b= ",a+b);
// console.log("a+b= ",a+b);
// console.log("a+b= ",a+b);
// console.log("a+b= ",a+b);