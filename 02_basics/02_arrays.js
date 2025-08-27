const marvel_heroes = ["SpiderMan", "AntMan", "IronMan"];
const dc_heroes = ["SuperMan", "Flash", "BatMan"];

// marvel_heroes.push(dc_heroes);
// console.log(marvel_heroes);

// updated_array = marvel_heroes.concat(dc_heroes);
// console.log(updated_array);

// Spread

const all_new_heroes = [...dc_heroes, ...marvel_heroes]; // Preffered
console.log(all_new_heroes);

const another_array = [1, 2, 3, [4, 5], 6, [7, 8, [9, 1, 3, [4, 7]]]];

const real_another_array = [another_array.flat(1)];
console.log(real_another_array);
const real_another_array1 = [another_array.flat(Infinity)];
console.log(real_another_array1);

console.log(Array.isArray("Sandeep"));
console.log(Array.from("Sandeep"));

const a = "asd";
const b = "qwe";
const c = "sdf";
console.log(Array.of(a, b, c));

console.log(Array.from({ key: "Value" })); // Need to pass whether Array needs to be created by key or value
