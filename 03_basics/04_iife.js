// Immediately Invoked Function Expressions (IIFE)
// To Prevent global scope pollution

(function chai() {
  // Named IIFE
  console.log(`DB Connected`);
})();

(() => {
  console.log(`DB Two Connected`);
})(); // Remember to add this semicolon

((name) => {
  //Parameterized IIFE
  console.log(`${name}, DB Two Connected`);
})("Sandeep"); // Remember to add this semicolon
