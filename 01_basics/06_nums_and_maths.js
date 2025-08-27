const score = 400;
console.log(score);

const newScore = new Number(800)
console.log(newScore);
console.log(newScore.toString().length);
console.log(newScore.toFixed(3));

const otherNumber = 1234.5678
const otherNumber2 = 12345.67890

console.log(otherNumber.toPrecision(3));
console.log(otherNumber2.toPrecision(5));
console.log(otherNumber2.toPrecision(7));

const hundread = 1000000
console.log(hundread.toLocaleString());
console.log(hundread.toLocaleString('en-IN'));


// =================================Maths=======================================

console.log(Math);
console.log(Math.abs(-289))
console.log(Math.round(2.89))
console.log(Math.ceil(2.29))
console.log(Math.floor(2.89))
console.log(Math.min(8,9,6,2,6,9));
console.log(Math.max(8,9,6,2,6,9));

console.log(Math.random())
console.log((Math.random()*10)+1)

const min = 10
const max = 20

console.log((Math.random() * (max - min + 1)) + min);
