// Objects can be created either by Constructor or by literals
// Constructor create singleton objects (single kind of itself)
// Literals create create multiple instances of objects

// Singleton - Constructor method
// Object.create()

// Object Literals
const mySym = Symbol("key1");
const jsUser = {
  name: "Sandeep",
  "full name": "Sandeep Rongali",
  age: 28,
  [mySym]: "key1",
  city: "Jaipur",
  loggedIn: true,
  daysWorked: ["Monday", "Wednesday"],
};

console.log(jsUser);
console.log(jsUser.age);
console.log(jsUser["full name"]);
jsUser.age = 30;
console.log(jsUser.age);
// Object.freeze(jsUser);
// jsUser.age = 35;
// console.log(jsUser.age);

jsUser.greeting = function () {
  console.log("Hello JS User");
};

jsUser.greetingTwo = function () {
  console.log(`Hello JS User, ${this["full name"]}`);
};

console.log(jsUser.greeting());
console.log(jsUser.greetingTwo());
