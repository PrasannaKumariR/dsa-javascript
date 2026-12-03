/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
  let left = 0;
  let right = 0;
  while (right < nums.length) {
    if (nums[right] !== 0) {
      let temp = nums[left];
      [nums[left], nums[right]] = [nums[right], nums[left]];
      left++;
    }
    right++;
  }
};

let nums = [0, 1, 0, 3, 12];
moveZeroes(nums);
console.log(nums); // [1, 3, 12, 0, 0]

let nums2 = [0, 0, 1];
moveZeroes(nums2);
console.log(nums2); // [1, 0, 0]

let nums3 = [4, 2, 4, 0, 0, 3, 0, 5, 1, 0];
moveZeroes(nums3);
console.log(nums3); // [4, 2, 4, 3, 5, 1, 0, 0, 0, 0]

let nums4 = [0, 0, 0, 0, 0];
moveZeroes(nums4);
console.log(nums4); // [0, 0, 0, 0, 0]
