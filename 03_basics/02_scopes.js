let a = 100;
const b = 200;
var c = 300;
d = 400;
if (true) {
  let a = 10;
  const b = 20;
  var c = 30;
  d = 40;
}
console.log(a);
console.log(b);
console.log(c);
console.log(d);

function one() {
  const username = "Sandeep";
  function two() {
    const website = "Rongali";
    console.log(username);
  }
  //   console.log(website);
  two();
}
one();

if (true) {
  const username = "Sandeep";
  if (username === "Sandeep") {
    const website = "Rongali";
    console.log(username + website);
  }
  //   console.log(website);
}
// console.log(username);

console.log(addOne(5));

function addOne(num) {
  return num + 1;
}

// console.log(addTwo(5)); // since addTwo is stored as variable, it can only be accessed after it is declared

const addTwo = function (num) {
  return num + 2;
};
console.log(addTwo(5));
