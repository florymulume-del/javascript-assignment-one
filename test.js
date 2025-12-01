console.log("hello world!")
// Single-line comment: declaring variables
let a=10;  
let b=5;
/*
Multi-line comment:
Performing arithmetic operations
and printing results
*/
console.log(a+b); //addition
console.log(a-b);//soustraction
console.log(a*b);//multiplication
console.log(a/b);//division
console.log(a%b);//remainder
// variable declaration with const

const PI=3.14159; // A constant value for Pi
console.log(PI);  //output: 3.14159

// Trying to reassign will cause an error
// PI = 3.14; //  TypeError: Assignment to constant variable

// Examples of Basic Data Types

//number
let age=25;
console.log(typeof age); //output: "number"

// string
let name="Flory";
console.log(typeof name); //output:"string"

//Boolean
let isStudent = true;
console.log(typeof isStudent); //output "boolean"
//undefined
let city;
console.log(typeof city);  //output:"undefined"
//nul
let car=null;
console.log(typeof car); //output: "object"

/*string data type
 concatenate and manipulate strings.*/
 
 //declaring strings
 let firstName ="flory";
 let lastName = "mulume";

 //output
 console.log(firstName);
 console.log(lastName);

 /*concatenating strings
 using + operator*/
 let fullName=firstName + " " + lastName ;
 console.log(fullName); //flory mulume

//  create booleans and use logic
let x = 10;
let y = 5;
console.log(x>y); //true
console.log(x < y);  // false
console.log(x == y); // true
console.log(x != 5);  // false
console.log(x >= 10); // true
console.log(y <= 3);  // false

// undefined vs Null
let c;
let d= null;

console.log(c == d);   // true  (loose equality converts types)
console.log(c === d);  // false (strict equality, different types)

console.log(c === undefined); // true
console.log(d === null);      // true
