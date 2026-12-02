// logic 1 follow up method

let string = "god";
let newString = "";

for (var i = string.length - 1; i >= 0; i--) {
  newString += string[i];
}
console.log(newString);

// logic 2 easier way

let string2 = "hello";

var splitString = string2.split("");
var reverseString = splitString.reverse();
var joinString = reverseString.join("");
console.log(joinString);

// logic 3 one line code

let string3 = "hello";

console.log(string3.split("").reverse().join(""));
