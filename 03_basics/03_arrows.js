const user = {
  username: "Sandeep",
  price: 999,
  welcomeMessage: function () {
    console.log(`${this.username}, Welcome to the website!`);
    console.log(this);
  },
};

console.log(user.welcomeMessage);
console.log(user.welcomeMessage());
user.username = "SandeepCool";
console.log(user.welcomeMessage());
console.log(this);

// function chai() {
//   let username = "Sandeep";
//   console.log(this);
//   console.log(this.username);
// }
// chai();

// const chai = function () {
//   let username = "Sandeep";
//   console.log(this);
//   console.log(this.username);
// };
// chai();

const chai = () => {
  let username = "Sandeep";
  console.log(this);
  console.log(this.username);
};
chai();

const addTwo = (num1, num2) => {
  return num1 + num2;
};
console.log(addTwo(3, 4));

// Implicit Return
const addTwoNumber = (num1, num2) => num1 + num2;
// const addTwoNumber = (num1, num2) => ( num1 + num2 );
const addTwoNumber1 = (num1, num2) => ({ username: "Sandeep" });
console.log(addTwoNumber(5, 7));
console.log(addTwoNumber1(5, 7));

// const myArray = [2, 5, 7, 3, 8];
// myArray.forEach(function () {});
// myArray.forEach(() => {});
// myArray.forEach(() => ());
