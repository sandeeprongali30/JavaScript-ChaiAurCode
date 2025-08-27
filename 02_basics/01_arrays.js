// Array

const myArray = [0, 1, 2, 3, 4, 5];
const myArray1 = ["Shaktimaan", "Naagraj", "JuniorG"];

const myArray2 = new Array(1, 2, 3, 4, 5, 6);

console.log(myArray, myArray1, myArray2);
console.log(myArray1[1]);

// Some Methods in Array

console.log(myArray1.push(9));
console.log(myArray1);
console.log(myArray1.pop());
console.log(myArray1);
console.log(myArray1.unshift(9));
console.log(myArray1);
console.log(myArray1.shift());
console.log(myArray1);
console.log(myArray1.includes(9));
console.log(myArray1);
console.log(myArray1.indexOf(9));
console.log(myArray1.indexOf("Naagraj"));

// slice, splice

console.log("A ", myArray);
const myArr1 = myArray.slice(1, 3);
console.log("myArr1 ", myArr1);
console.log("A ", myArray);

const myArr2 = myArray.splice(1, 3);
console.log("myArr2 ", myArr2);
console.log("A ", myArray);
