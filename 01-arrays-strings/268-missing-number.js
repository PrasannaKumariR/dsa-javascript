/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function (nums) {
  let n = nums.length,
    xor1 = 0,
    xor2 = 0;
  for (let i = 0; i < n; i++) {
    xor1 ^= nums[i];
  }
  for (let i = 0; i <= n; i++) {
    xor2 ^= i;
  }
  return xor1 ^ xor2;
};

console.log(missingNumber([3, 0, 1])); // 2
console.log(missingNumber([0, 1])); // 2
console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]));
