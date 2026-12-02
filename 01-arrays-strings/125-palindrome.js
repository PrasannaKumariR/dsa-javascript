// valid palindrome
// 1. algorithm
// 2. reverse and join
// 3. clean string & replace

// 1.
function isPalindrome(str) {
  let length = str.length;
  for (let i = 0; i < length; i++) {
    if (str[i] !== str[length - 1 - i]) return false;
  }
  return true;
}
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false

// 2.
function isPalindrome(str) {
  if (str === str.split("").reverse().join("")) {
    return true;
  }
  return false;
}
console.log(isPalindrome("madaM")); // false

// 3.
function isPalindrome(str) {
  str = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let length = str.length;
  for (let i = 0; i < length; i++) {
    if (str[i] !== str[length - 1 - i]) return false;
  }
  return true;
}
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true

// 4.
function isPalindrome(str) {
  str = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let length = str.length;
  for (let i = 0; i < length; i++) {
    if (str[i] !== str[length - 1 - i]) return false;
  }
  return true;
}
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false
