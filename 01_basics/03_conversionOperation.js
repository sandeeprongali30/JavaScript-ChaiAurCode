let score1 = 33
let score2 = "33"
let score3 = "33asd"
let score4 = "asdfg"
let score5 = true
let score6 = false
let score7;
let score8 = null
let score9 = ""

typeScore1 = typeof(String(score1))
typeScore2 = typeof(Number(score2))
typeScore3 = typeof(Number(score3))
typeScore4 = typeof(Number(score4))
type1Score4 = typeof(Boolean(score4))
typeScore5 = typeof(Number(score5))
typeScore6 = typeof(Number(score6))
typeScore7 = typeof(Number(score7))
type1Score7 = typeof(Boolean(score7))
typeScore8 = typeof(Number(score8))
typeScore9 = typeof(Boolean(score9))

valueScore1 = String(score1)
valueScore2 = Number(score2)
valueScore3 = Number(score3)
valueScore4 = Number(score4)
value1Score4 = Boolean(score4)
valueScore5 = Number(score5)
valueScore6 = Number(score6)
valueScore7 = Number(score7)
value1Score7 = Boolean(score7)
valueScore8 = Number(score8)
valueScore9 = Boolean(score9)

console.table([typeScore1, typeScore2, typeScore3, typeScore4, type1Score4, typeScore5, typeScore6, typeScore7, type1Score7, typeScore8, typeScore9])
console.table([valueScore1, valueScore2, valueScore3, valueScore4, value1Score4, valueScore5, valueScore6, valueScore7, value1Score7, valueScore8, valueScore9])

// NAN => Not a Number -> Type number

//*****************************************Operations*****************************************

let x = 5
let y = ++x

let a = 8
let b = a++

console.log(`x:${x}, y:${y}`);
console.log(`a:${a}, b:${b}`);

let value = 3
let negValue = -value

console.log(negValue);

// Arithmetic Operation
// console.log(2+3);
// console.log(2-3);
// console.log(2*3);
// console.log(2/3);
// console.log(2**3);
// console.log(2%3);

// let str1 = "Hello, "
// let str2 = "Sandeep!"
// let str3 = str1 + str2
// console.log(str3);

// console.log("1" + 2);
// console.log(1 + "2");
// console.log("1" + "2" +3);
// console.log("1" + "2" + 3 + 4 + 5 + 6);
// console.log(1 + 2 + 3 + "4" + 5 + 6); // String always takes precedence


console.log(+true);
console.log(-true);
// console.log(true+); // This will through error as this is not allowed
console.log(+"");
