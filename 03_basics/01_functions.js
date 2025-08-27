function sayMyName() {
  console.log("S");
  console.log("A");
  console.log("N");
  console.log("D");
  console.log("E");
  console.log("E");
  console.log("P");
}

sayMyName();

// function addTwoNumbers(number1, number2) {
//   console.log(number1 + number2);
// }

// addTwoNumbers(3, 4);
// const result = addTwoNumbers(3, 4);
// console.log("Result is: ", result);

// function addTwoNumbers(number1, number2) {
//   let result = number1 + number2;
//   return result;
// }
// console.log(addTwoNumbers(5, 7));

function addTwoNumbers(number1, number2) {
  return number1 + number2;
}
console.log(addTwoNumbers(5, 7));

function loginUserMessage(username = "sam") {
  if (!username) {
    return "Please enter a valid username";
  }
  return `${username} just logged in`;
}
// loginUserMessage("Sandeep");
console.log(loginUserMessage()); // Gives undefined when no if logic
// console.log(loginUserMessage("Sandeep"));

// Rest Operator
function calculateCartValue(val1, val2, ...num) {
  return num;
}

console.log(calculateCartValue(200, 300, 500, 800, 1200));

const user = {
  username: "Sandeep",
  price: 999,
};
function handleObject(anyObject) {
  return `The Username is ${anyObject.username} and the price is ${anyObject.price}`;
}
// console.log(handleObject(user));

console.log(
  handleObject({
    username: "Sam Altman",
    price: 399,
  })
);

const myNewArray = [100, 200, 300, 400];
function returnSecondValueArray(getArray) {
  return `The value at 2nd place is ${getArray[1]}`;
}
// console.log(returnSecondValueArray(myNewArray));
console.log(returnSecondValueArray([100, 200, 300, 400]));
