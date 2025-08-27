let myDate = new Date()
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleString());
console.log(myDate.toLocaleString("en-IN"));
console.log(typeof myDate);

// let myCreatedDate = new Date(2025, 8, 16);
// let myCreatedDate = new Date(2025, 0, 16, 5, 3);
// console.log(myCreatedDate.toString())

// let myCreatedDate = new Date("2025-09-13");
let myCreatedDate = new Date("09-12-2025");
console.log(myCreatedDate.toDateString());

let myTimeStamp = Date.now()
console.log(myCreatedDate.getTime());
console.log(myTimeStamp);
console.log(Math.floor(myCreatedDate/1000))
console.log(myCreatedDate.getMonth() + 1)

let newDate = new Date();
newDate.toLocaleString('default', {
    weekday: "long"
})




