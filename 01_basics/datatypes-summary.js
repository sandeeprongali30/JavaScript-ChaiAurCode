// Datatypes are defined based on how they are stored in memory and how they are fetched
// Primitive Datatype
// 7 Types (Call By Value): String, Number, null, undefined, Symbol, BigInt

// Non-Primitive Datatype
// (Call By Reference): Array, Objects, Functions

//Dynamically-typed
//Dynamically-typed languages are those (like JavaScript) where the interpreter assigns variables a type at runtime based on the variable's value at the time.

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

const bigNumber = 98765432109876543210n

console.log(typeof bigNumber);

const heroes = ["Shaktiman", "Naagraj", "JuniorG"]
const myObj = {
    myName: "Sandeep Rongali",
    age: 28,
    city: "Jaipur"
}
let myFunction = function(){
    console.log("Hello, World!");
}

console.table([typeof(heroes), typeof(myObj), typeof(myFunction)])

console.table([heroes, myObj, myFunction])

console.log(myFunction());

// =====================================================================================================

// Stack (Primitive Datatype - Use a copy of value - Actual value is not changed)
// Heap (Non Primitive Datatype - Use Reference of value - Change in value is reflected wherever referenced)

let userOne = "Stack1"
let userTwo = userOne

userTwo = "Stack2"

console.log(userOne);
console.log(userTwo);

let userThree = {
    id: "Heap1"
}

let userFour = userThree
userFour.id = "Heap2"

console.log(userThree.id);
console.log(userFour.id);





