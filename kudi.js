// function twoSum(nums, target) {
//   const obj = {}; // to store numbers and their indices
//   console.log(nums.length);
//   for (let i = 0; i < nums.length; i++) {
//     const current = nums[i];
//     const complement = target - current;

//     console.log('complementcomplementcomplement', target, current);
//     // // Check if complement is already in map
//     // if (obj.hasOwnProperty(complement)) {
//     //   return [obj[complement], i];
//     // }

//     // // Store current number and its index in map
//     // obj[current] = i;
//   }

//   //   console.log('mapmapmap', obj); // just for debugging
// }

// Input: nums = [3,2,4], target = 6
// Output: [1,2]

// function twoSum(arr, target) {
//   let objfindindex = {};

//   for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     let complient = target - element;

//     console.log('complientcomplientcomplient', complient);

//     if (objfindindex.hasOwnProperty(complient)) {
//       console.log('yaesyeasyesyes');
//       return [objfindindex[complient], i];
//     }

//     objfindindex[element] = i;

//   }
//   return objfindindex;
// }

// console.log(twoSum([3, 2, 4], 6));

// let obj = {
//   name: 'adil',
//   class: 'BCA',
// };

// console.log(obj.hasOwnProperty('class'));

// Input: nums = [3,3], target = 6
// Output: [0,1]

// const findoutput = (arr, point) => {
//   let obj = {};

//   for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     let complient = point - element;
//     if (obj.hasOwnProperty(complient)) {
//       return [obj[complient], i];
//     }
//     obj[element] = i;
//   }
//   return obj;
// };

// const findoutput = (arr, point) => {
//   let obj = {};

//   for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     const pre = point - element;
//     if (obj.hasOwnProperty(pre)) {
//       return [obj[pre], i];
//     }
//     obj[pre] = i;
//   }
// };
// console.log(
//   'findoutputfindoutputfindoutput',
//   findoutput([3, 3, 6, 5, 4, 5, 8], 6),
// );

// let a = '';
