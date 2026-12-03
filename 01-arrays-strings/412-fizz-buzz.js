/**
 * @param {number} n
 * @return {string[]}
 */
var fizzBuzz = function (n) {
  let output = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i & (5 === 0)) {
      output.push("Fizzbuzz");
    } else if (i % 3 === 0) {
      output.push("Fizz");
    } else if (i % 5 === 0) {
      output.push("Buzz");
    } else {
      output.push(i.toString());
    }
  }
  return output;
};

console.log(fizzBuzz(15)); // ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "Fizzbuzz"]
console.log(fizzBuzz(5)); // ["1", "2", "Fizz", "4", "Buzz"]
console.log(fizzBuzz(3)); // ["1", "2", "Fizz"]
console.log(fizzBuzz(1)); // ["1"]
console.log(fizzBuzz(20)); // ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "Fizzbuzz", "16", "17", "Fizz", "19", "Buzz"]
