// console.log(2 > 3); // Return boolean
// console.log(2 >= 3);
// console.log(2 < 3 );
// console.log(2 <= 3);
// console.log(2 == 3);
// console.log(2 != 3);

// console.log("2" > 3);
// console.log("02" > 3);

console.log(null > 0); // Return False
console.log(null == 0); // Return False
console.log(null >= 0) // This Gives True

// The reason is that an equality check == and comparisons > < >= <= works differently.
// Comparison convert null to a number, treating it as 0. That's why (3) null >= 0 is True while null > 0 is false. 
// Comparison with undefined will always gives false.

// === Strict Check

console.log("2" === 2);


