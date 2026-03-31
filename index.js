// console.log('I LIKE IT');
// console.log('I LOVE U');


// window.alert('this is an alert box');


// document.getElementById("h1").textContent = "i am writing by java";
// document.getElementById("p1").textContent = 'VIBHUTI NARAYAN MISHRA';


// let cgpa = 9.17;
// let name = "adarsh";
// let price = 900;
// let online = true;
// console.log(`your name is ${name}`);
// console.log(`your cgpa is ${cgpa}`);
// console.log(`rate is ${price}`);
// console.log(`bro is online(true or false) ${online}`);


// let a = 100;
// a+=100;
// console.log(a);


// taking the input from the user 
// 1 using the window prompt 
// let username ;
// username = window.prompt(`WHAT IS YOUR NAME????`);
// console.log(username);


// 2 by html document 
// let username;
// document.getElementById("done").onclick = function(){
//     username = document.getElementById("name").value;
//     document.getElementById("h1").textContent = `hello ${username}`;

// }


// TYPE CONVERSIONS BETWEEN DATA TYPES
// let age = window.prompt("enter age"); // window prompt ka default datatype string hota hai 
// age = Number(age); // converting in number data type
// age+=1;
// console.log(age);

// function to convert are Number() , String() , Boolean()
// if u convert an empty string into boolean then it will be false so it can be used to check if the string is empty or not


// creating a function which gives the area of the circle
// const pi = 3.14;
// let radius = window.prompt(`give radius`);
// radius = Number(radius);
// let area = pi*radius*radius;
// console.log(`area of the circle is ${area}`);



// creating a counter 
// let count = 0 ;
// document.getElementById("count").textContent = count;
// document.getElementById("decrease").onclick = function(){
//     count--;
//     document.getElementById("count").textContent = count;
// }
// document.getElementById("increase").onclick = function(){
//     count++;
//     document.getElementById("count").textContent = count;
// }
// document.getElementById("reset").onclick = function(){
//     count=0;
//     document.getElementById("count").textContent = count;
// }


// Math properties
// Math.PI , Math.E 
// to roundoff use Math.round() , to roundup Math.ceil() , to rounddown use Math.floor() and Math.trunc() to erase decimal
// for power use pow(a,b) all like numpy


//RANDOM NUMBER
// let random;
// document.getElementById("dabba").onclick = function(){
//     random = Math.trunc(Math.random()*100)+1;
//     document.getElementById("number").textContent = random;
// }


// CONDITIONAL STATEMENTS ARE JUST LIKE C 
// document.getElementById("get").onclick = function(){
//     let age = document.getElementById("age").value;
//     if(age>18){
//         document.getElementById("message").textContent = 'WELCOME' ;
//     }else{
//         window.alert('sorry age should be more then 18');
//     }
// }

// const confirm = document.getElementById("confirm");
// const check = document.getElementById("check");
// const amazon = document.getElementById("amazon");
// const netflix = document.getElementById("netflix");
// const jio = document.getElementById("jio");
// const p1 = document.getElementById("subscribed");
// const p2 = document.getElementById("result");

// confirm.onclick = function(){
//     if(check.checked){
//         p1.textContent = "U ARE SUBSCRIBED" 
//     }else{
//         p1.textContent = "U ARE NOT SUBSCRIBED"
//     }

//     if(amazon.checked){
//         p2.textContent = "U ARE SUBSCRIBED TO AMAZON";
//     }else if(netflix.checked){
//         p2.textContent = "U ARE SUBSCRIBED TO NETFLIX";
//     }else if(jio.checked){
//         p2.textContent = "U ARE SUBSCRIBED TO JIO";
//     }else{
//         p2.textContent = "NO SUBSCRIPTION";
//     }
// }

// SWITCHES ARE JUST LIKE C IN THIS CASE 


// STRING METHODS
// .charAt(index) , indexof('_') ,  string.length , to remove the extra spaces use string.trim , string.toUpperCase()
// string.repeat(no of times) , string.StartWith("_") , string.endsWith() , string.includes("_") , string.replaceAll(" " , "")
// string.padStart(length,"with") increase the length using with , string.padEnd(same like start)


// to slice string use string.slice(start,end) just like in python 
// let fullname = "adarsh gupta";
// let firstname = fullname.slice(0,6);
// console.log(firstname);
// let lastname = fullname.slice(7,);
// console.log(lastname);


// extra operators === strict equality operator it returns true only if both are equal in value and datatype
// !== strict not equality operator returns true when both are not equal in values as well as datatypes


// while loop
// let username = window.prompt("enter name");
// while(username===""){
//     username = window.prompt("enter name");
// }
// console.log(username);

//simple login page 
// let username = "adarsh";
// let password = 1234;

// const name = document.getElementById("name");
// const pass = document.getElementById("pass");
// const submit = document.getElementById("submit");
// const reset = document.getElementById("reset");
// const sub = document.getElementById("sub");
// // Fixed the typo from 'documnet' to 'document'
// const result = document.getElementById("result"); 

// // Use a function to reset multiple fields at once
// reset.onclick = function() {
//     name.value = "";    // Clears the username input
//     pass.value = "";    // Clears the password input
   
//     result.textContent = ""; // Clears the previous login message
// };

// submit.onclick = function() {
//     // Note: use Number() if password must strictly be a number, 
//     // or rely on == for loose equality if 'pass.value' is a string
//     if(username === name.value && password == pass.value) {
//         result.textContent = "SUCCESSFULLY LOGGINED";
//         result.style.color = "green";
//     } else {
//         result.textContent = "WRONG USERNAME OR PASSWORD";
//         result.style.color = "red";
//     }
// };


//for loop just like in c 
// for(let i = 0 ;i<=2 ; i++){
//     console.log("hello");
// }



// making a number guessing game 
// BEST METHOD TO GENERATE A RANDOM NUMBER 
// const min = 1;
// const max = 100;
// const number = Math.floor(Math.random()*(max-min+1))+min;


// let guess = window.prompt("enter any number");
// guess = Number(guess);
// while(guess!=number){
//     guess = window.prompt("enter any number");
//     guess = Number(guess);
// }

// console.log("U GUESSED");


// function syntax is as same as c
// function add(x,y){
//     console.log(x+y);
// }
// add("adarsh" , "gupta") ;

// when u create a variable inside the curly brases then they are the local variables otherwise global variable 

//TEMPERATURE CONVERTER
// const ctof = document.getElementById("ctof");
// const ftoc = document.getElementById("ftoc");
// const result = document.getElementById("result");
// let new_val;
// function convert(){
//     const value = document.getElementById("input").value;
//     if(value===""){
//         result.textContent = `enter a value to convert`;
//     }else{
//         const num = Number(value);
//         if(ctof.checked){
//             new_val = (9/5)*num+32;
//             result.textContent = `value = ${new_val}F`;
//         }else if(ftoc.checked){
//             new_val = (num-32)*(5/9);
//             result.textContent = `value = ${new_val}C`;
//         }else{
//             result.textContent = `PLEASE SELECT AN UNIT`;
//         }  
//     }   
// }


// In JavaScript,
// a string is not an array, but it is considered array-like.
// array me tum element ko change kar sakte ho but string me nai kar sakte 

//ARRAY
// let fruits = ["apple" , "banana" , "orange"];
// console.log(fruits);
// to pop an element from the end use fruits.pop() , from the starting fruits.shift() , 
// to add at end fruits.push("mango") , at the starting then use fruits.unshift("mango") 
// for the length use array.length 
//string wale to hai he

// best version to access the element of the array use same as the python method 
// for(let a of fruits){
//     console.log(a);
// }
// to sort the elements array.sort() and to reverse it add .reverse() in sort

// let numbers = [1,2,3,4,5];
// let max = Math.max(numbers); yaha tum array ko directly nai dal sakte 
// console.log(max);
//to unpack the elements of array also works for strings we use SPREAD OPERATOR use ...before array
// .join("") to join a character between the elements in array

//WE CAN USE SPREAD OPERATOR TO APPEND TWO ARRAYS , ADD AN EXTRA ELEMENT , OR JOIN FUNCTION 

// let fruits = ["apple" , "banana" , "guava"];
// let vegitables = ["potato" , "ladyfinger" , "loki"];
// let mix = [...fruits , ...vegitables];
// console.log(mix);   



// REST OPERATOR(...REST) IT BASICALLY DOES THE OPPOSITE OF SPREAD OPERATOR IT JOINS THE DIFFERENT ELEMENTS IN AN SINGLE ARRAY
// BEST USE IS THAT WE CAN SEND ANY NUMBER OF PARAMETERS IN REST OPERATOR FUNCTION 
// const a = 1;
// const b = 2;
// const c = 3;
// const d = 4;
// const e = 5;
// const f = 6;
// function combine(...all){
//     console.log(all);
// }
// combine(a,b,c,d,e,f);

// function combinestring(...all){
//     let a = "";
//     for(let b of all){
//         a+=b;
//     }
//     console.log(a);
// }
// combinestring("hello" , "my" , "name" , "is" , "adarsh" , "gupta");

// for inserting an html in an element we use .innerHTML


function work(){
    const input = document.getElementById("input").value;
    const values = document.getElementById("values");
    const images = document.getElementById("images");
    const roll = document.getElementById("roll");
    let value = [];
    let image = [];
    for(let i = 1 ; i<=input ; i++){
        let num = Math.floor(Math.random()*6)+1;
        value.push(num);
        image.push(`<img src="images/dice_${num}.png" alt="dice_${num}">`);
    }
    values.textContent = `DICE-->${value.join(",")}`;
    images.innerHTML = image.join(" ");
        
    
}