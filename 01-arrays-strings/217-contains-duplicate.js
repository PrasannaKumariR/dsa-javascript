// First approach – Checking whether a number already exists
var containsDuplicate = function (nums) {
  const counts = {};
  for (let i = 0; i < nums.length; i++) {
    if (counts[nums[i]]) {
      return true;
    } else {
      counts[nums[i]] = 1;
    }
  }
  return false;
};

console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3, 4])); // false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // true

// Second approach – Using a hash map to count frequencies
var containsDuplicate = function (nums) {
  const count = {};
  for (let num of nums) {
    count[num] = count[num] + 1 || 1;
    if (count[num] > 1) {
      return true;
    }
  }
  return false;
};

console.log(containsDuplicate([1, 2, 3, 1])); // true
console.log(containsDuplicate([1, 2, 3, 4])); // false
console.log(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])); // true
