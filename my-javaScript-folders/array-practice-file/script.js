// INSERTION SORT

// [9, 5, 2, 8, 3]

function insertionSortMethod(arr) {
  for (let i = 1; i < arr.length; i++) {
    // i = 1 ko lete kyuki 0 mtlb akele ki value ho to vo hamesa sort from hi hoti hai isiliye 1 lete hai

    let key = arr[i]; // yaha ye varible create karke jo i ki value(5) hai usko save kar lete hai kyuki age del ho jayegi

    let j = i - 1; // yaha per  peeche wali value(9) ko lete hai compare karne ke liye ab do value ho jayegi

    while (j >= 0 && arr[j] > key) {
      // yaha per j wali value jo peeche compare karete hai ki kya ye i se badi hai
      arr[j + 1] = arr[j]; // yaha per age i wali value jo choti hai usko dono jagh per ab vahi hogi [9, 9, 2, 8, 3] hoga
      // mtlb ab chhoti wali  value i del  wali value del ho gi lekin varible mai save hai

      j--; // ye karet hai ki peeche agr value hai or to usko bhi check karte raho mtlb loop peeche chalega
    }
    arr[j + 1] = key; // yaha j ki value hai -1 kyuki jo value hoti hai maine usme ek ght jata hai to 0 se -1 ban gyi thi while
    // while loop ki vajh se iiliye ab -1 + 1 = 0 to key ki value 5 jo save kiya tha yaha per copy kar denge
  }

  return arr; //yahi method repaeat hota rahgea or arr sort ho jayegi
}

// BOBBLE SORT
// [9. 8, 6, 5, 4, 3]
function bobbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      // yaha se limit de di hai ki ander wala kab tk chelega jb
      // 0 per hoga to length se ek ght jaga or khud ko bhi ghta lenge islie ek or -1 kar denge
      if (arr[j] > arr[j + 1]) {
        let empty = arr[j + 1]; // yaha per variable age wali value ko save karke rahka hai value(8) save value hai
        arr[j + 1] = arr[j]; // yaha per age wali value ko swap kar diya peeche wali se
        //mltb dono jagh peche wali value ko cpoy kar diya [9, 9, 6, 5, 4, 3] hai
        arr[j] = empty; // ab yaha per jo age value kosave karke rakh tha use yaha paste kar diya j mltb ki jb 8 ko [8, 9, 6, 5, 4, 3]
      }
      // ab phir ye loop dubra chalega ander wala or j ki value 1 ho jayega or aise hi hoga
    }
  }
  return arr;
}

// SecondLargest

// [10, 30, 1, 45, 3, 67]
function secondLargest(arr) {
  let firstLarge = -Infinity; // man lete hai ki ki programmming ka sabe chhota num le liya hai
  let secondLarge = -Infinity; // yaha per bhi vahi sabse chhota le liya hai kyuki dursa cahiya

  for (let num of arr) {
    // ye for of loop hai isi arr ke har ek charcter ko dega
    if (num > firstLarge) {
      secondLarge = firstLarge; // phir swap kar diya hai secondLarge ko first se
      firstLarge = num; // yaha per num ko first ki jagr baita diya hai
    } else if (num > secondLarge || num !== firstLarge) {
      // ye else if isliye agr vo first wale se na ho lekin second wale ho bada to usko swap keke age wala mil jaye
      secondLarge = num; // isme ye || wala taki duplicate na mile
    }
  }
  return secondLarge;
}
console.log(secondLargest([23, 14, 39, 5, 35]));

function getSecondLargest(arr) {
  // code here
  let large = -Infinity;
  let secondLarge = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > large) {
      secondLarge = large;
      large = arr[i];
    } else if (arr[i] > secondLarge && arr[i] !== large) {
      secondLarge = arr[i];
    }
  }
  if (secondLarge === -Infinity) {
    return -1;
  } else {
    return secondLarge;
  }
}

console.log(getSecondLargest([15, 2, 45, 6, 2, 67]));

// Array Leader
function arrayLeaders(arr) {
  let leader = [];
  let right = -Infinity;
  for (let i = arr.length - 1; i >= 0; i--) {
    // yaha peeche se check karegne kyu right mai uske kuch nahi hoga o vo leader hle se hota hai
    if (arr[i] > right) {
      leader.push(arr[i]);
      right = arr[i];
    }
  }
  return leader.reverse();
}

console.log(arrayLeaders([20, 10, 2, 3, 4, 5, 3]));

// missingnum

function findMissingNum(arr, N) {
  let sum = (N * (N + 1)) / 2; // hame pata hai ki sab sab num ka sum aisa nikal skate hai jo num hai unka sum nikal kar minus kar denge to
  // vo jo missing num hai mil jayega
  let currentSum = 0;
  for (num of arr) {
    currentSum += num;
  }
  return sum - currentSum;
}
console.log(findMissingNum([1, 3, 4, 5], 5));

function targetSumIndex(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}

console.log(targetSumIndex([1, 2, 4, 5], 3));

// Moves Zero

function movesZeroLast(arr) {
  let movesArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      movesArr.push(arr[i]);
    }
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === 0) {
      movesArr.push(arr[i]);
    }
  }
  return movesArr;
}
console.log(movesZeroLast([0, 4, 5, 6, 0, 2, 3]));

// find missing

// input [1,3,4,5,6]  output 2

function findMissing(N, arr) {
  let sum = (N * (N + 1)) / 2;
  let currSum = 0;
  for (let i = 0; i < arr.length; i++) {
    currSum += arr[i];
  }
  return sum - currSum;
}

console.log(findMissing(6, [1, 3, 4, 5, 6]));

// Maximum gold in grid

/* 
You are given a 2-dimensional array of size N x M. 
It represents a gold mine. Each field in this mine contains a positive integer 
which is the amount of gold that cell contains. 
Initially a miner can start from any row in the first column. From a given cell, the miner can move to the

cell diagonally up towards the right to the right to the cell

diagonally down towards the right 

Find out maximum amount of gold which he can collect.
*/

function maximumGold(arr) {
  const n = arr.length;
  if (n === 0) return 0; // if n =0 return 0;

  const m = arr[0].length; // column
  const dp = Array.from({ length: n }, () => Array(m).fill(0)); // this create new array fill with 0

  for (let i = 0; i < n; i++) {
    dp[i][m - 1] = arr[i][m - 1];
  }

  // traverse

  for (let col = m - 2; col >= 0; col--) {
    for (let row = 0; row < n; row++) {
      let right = dp[row][col + 1];
      let rightUp = row - 1 >= 0 ? dp[row - 1][col + 1] : 0;
      let rightDown = row + 1 < n ? dp[row + 1][col + 1] : 0;

      dp[row][col] = arr[row][col] + Math.max(right, rightUp, rightDown);
    }
  }

  let maxGold = 0;

  for (let i = 0; i < n; i++) {
    maxGold = Math.max(maxGold, dp[i][0]);
  }

  return maxGold;
}

console.log(
  maximumGold([
    [2, 3, 4],
    [4, 3, 2],
    [1, 2, 3],
  ]),
);

/*  Problem Statement & Rules
Given an N x M grid of non-negative numbers, find a path from the Top-Left corner (0, 0) to the Bottom-Right corner (N-1, M-1) that minimizes the total sum.
• Allowed Moves: You can only move Right or Down.
• No diagonal moves, no moving left, and no moving up.
*/

function minGold(arr) {
  const n = arr.length;
  if (n === 0) return 0;

  const m = arr[0].length;

  const dp = Array.from({ length: n }, () => Array(m).fill(0));

  dp[n - 1][m - 1] = arr[n - 1][m - 1];

  for (let col = m - 2; col >= 0; col--) {
    dp[n - 1][col] = arr[n - 1][col] + dp[n - 1][col + 1];
  }

  for (let row = n - 2; row >= 0; row--) {
    dp[row][m - 1] = arr[row][m - 1] + dp[row + 1][m - 1];
  }

  // traverse

  for (let row = n - 2; row >= 0; row--) {
    for (let col = m - 2; col >= 0; col--) {
      let right = dp[row][col + 1];
      let down = dp[row + 1][col];

      dp[row][col] = arr[row][col] + Math.min(right, down);
    }
  }

  return dp[0][0];
}

console.log(
  minGold([
    [2, 3, 4],
    [5, 3, 2],
    [4, 1, 5],
  ]),
);

/*  Add Average to Array
Aapko ek function likhna hai jo ek numbers ka array (myArr) lega. 
Aapko us array ka average (ausat) nikalna hai, aur fir us average ko array ke bilkul aakhri mein jodna (add karna) hai. 
End mein aapko woh naya array return karna hai.*/

function addAverageToArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  arr.push(sum / arr.length);
  return arr;
}

/*Unique Paths
You are given two integers m and n, representing the dimensions of a matrix. Your task is to start from the upper left position, i.e. (0, 0) and end up at the bottom right cell, 
i.e. (m - 1, n - 1) with the condition that you can only travel either downwards or rightwards, 
i.e. from (r, c) you can go to either (r + 1, c) or (r, c + 1).*/

function uniquePathCounter(arr) {
  const n = arr.length;
  if (n === 0) return 0;
  const m = arr[0].length;
  const dp = Array.from({ length: n }, () => Array(m).fill(1));

  for (let row = 1; row < n; row++) {
    for (let col = 1; col < m; col++) {
      dp[row][col] = dp[row - 1][col] + dp[row][col - 1];
    }
  }
  return dp[n - 1][m - 1];
}

console.log(
  uniquePathCounter([
    [2, 2],
    [1, 1],
  ]),
);

// Count aMaze Path

function countMazePath(arr) {
  let n = arr.length;
  if (n === 0) return 0;
  let m = arr[0].length;
  let dp = Array.from({ length: n }, () => Array(m).fill(0));

  dp[0][0] = 1;

  for (let row = 1; row < n; row++) {
    dp[row][0] = dp[row - 1][0];
  }

  for (let col = 1; col < m; col++) {
    dp[0][col] = dp[0][c0l - 1];
  }

  for (let row = 1; row < n; row++) {
    for (let col = 1; col < m; col++) {
      dp[row][col] = dp[row - 1][col] + dp[row][col - 1];
    }
  }

  return dp[n - 1][m - 1];
}

/*Unique Paths (Standard Maze Path)
Problem Statement:
There is a robot on an m x n grid. The robot is initially located at the top-left corner, i.e., grid[0][0].
The robot tries to move to the bottom-right corner, i.e., grid[m - 1][n - 1]. 
The robot can only move either down or right at any point in time.
Given the two integers m and n, return the number of possible unique paths that the robot can take to reach the bottom-right 
corner. */

function uniqueMazePathCounter(arr) {
  let n = arr.length;
  let m = arr[0].length;

  let dp = Array.from({ length: n }, () => Array(m).fill(0));

  dp[0][0] = 1;

  for (let row = 1; row < n; row++) {
    dp[row][0] = dp[row - 1][0];
  }

  for (let col = 1; col < m; col++) {
    dp[0][col] = dp[0][col - 1];
  }

  for (let row = 1; row < n; row++) {
    for (let col = 1; col < m; col++) {
      dp[row][col] = dp[row - 1][col] + dp[row][col - 1];
    }
  }
  return dp[n - 1][m - 1];
}
console.log(
  uniqueMazePathCounter([
    [1, 2, 3],
    [2, 3, 4],
    [4, 3, 2],
  ]),
);

/*Problem: You are given an N × M grid. You start at the top-left corner (0, 0) and 
want to reach the bottom-right corner (N-1, M-1). 
You can only move Down or Right. 
Write a JavaScript function countPaths(N, M) that returns the total number of unique paths to reach the destination.
• Example: countPaths(3, 3) should return 6.
• Bonus Challenge: Can you optimize it to run in \(O(N \times M)\) time using dynamic programming? */

function pathCountWithSpaceComplexity(n, m) {
  // 1. Sabse pehle 1D array banaya aur '1' se fill kiya.
  // Ye hamari sabse pehli line (Row 0) ko represent karta hai.

  let dp = Array(m).fill(1); // e.g., [1, 1, 1]

  // 2. Row 0 ka kaam ho gaya, ab bache hue rows (1 se lekar n-1 tak) ke liye loop chalega.

  for (let row = 1; row < n; row++) {
    // 3. Har row ke andar, column 1 se start karenge (kyuki col 0 hamesha 1 hi rahega).

    for (let col = 1; col < m; col++) {
      // Current cell ki nayi value = purani value (jo upar se aayi) + pichli value (jo left se aayi)
      // Yahan hum jahan hain (dp[col]) usme theek apne peeche wale (dp[col-1]) ko add kar rahe hain.

      dp[col] = dp[col] + dp[col - 1];
    }
  }

  // Loop ke chalne par array aise badlega:
  // Pehli baar loop chalne ke baad (Row 1): array [1, 2, 3] ban jayega.
  // Agli baar loop chalne ke baad (Row 2): array [1, 3, 6] ban jayega.
  // Ye process har row ke liye chalta rahega jab tak grid khatam nahi hota.
  return dp[m - 1];
}
console.log(pathCountWithSpaceComplexity(3, 3)); // Output: 6

/*Given an array of integers. Compute recursively the number of times that the value 11 appears in the array. We'll use the convention of considering only the part of the array that begins at the given index. In this way, a recursive call can pass index+1 to move down the array. The initial call will pass in the index as 0.

array11([1, 2, 11], 0) → 1
*/

function array11(nums, index){
  if(index >= nums.length) return 0;

  if(nums[index] === 11){
    return 1 + array11(nums, index+1);
  }

  return array11(nums, index+1);
}

// find maximum or minimum element 
 let arr = [1,23,42,12,11]

 let max = arr[0];
 let min = arr[0];

 for(let i=0; i<arr.length; i++){
  if(arr[i]>max){
    max = arr[i]
  }

  if(arr[i]<min){
    min= arr[i]
  }
 }

 console.log(`Min: ${min}  Max: ${max}`);

//  Array reverse

let arr1 = [1,2,3,4,5,6,7,8,9];

let left = 0;
let right = arr1.length-1;

while(left<right){
  [arr1[left], arr1[right]] = [arr1[right], arr1[left]];
  left++;
  right--;
}

console.log(arr1);

// second largest 

let arr2 = [12, ,34, 56, 2, 46, 7];

let first = -Infinity;
let second = -Infinity;

for(let num of arr2){
  if(num>first){
    second = first;
    first = num
  } else if(num>second && num<first){
    second = num;
  }
}
console.log(second);

// Question 6: Array mein jo numbers ek se zyada baar aaye hain (duplicates), unhe print karein.
// Example: [4, 3, 2, 7, 8, 2, 3, 1] -> Output: [2, 3]

const arr6 = [1,3,4,5,223,43];
const visited = new Set();
const duplicates = new Set();

for (let num of arr6) {
    if (visited.has(num)) {
        duplicates.add(num);
    } else {
        visited.add(num);
    }
}

console.log([...duplicates]); // Output: [2, 3]

// Question 4: Array ke sabhi 0 ko end mein le jayein, baaki numbers ka order wahi rehna chahiye.
// Example: [0, 1, 0, 3, 12] -> [1, 3, 12, 0, 0]

const arr4 =[56,3,0,0,76,4];
let pos = 0;

for (let i = 0; i < arr4.length; i++) {
    if (arr4[i] !== 0) {
        [arr4[pos], arr4[i]] = [arr4[i], arr4[pos]];
        pos++;
    }
}

console.log(arr4); // Output: [1, 3, 12, 0, 0]

// ==========================================
// 1. Array mein se sabse bada (Largest) number find karein
// ==========================================
const numbers =[2,3,4,5];

const maxNum = Math.max(...numbers);
console.log("Largest Number:", maxNum); // Output: 89


// ==========================================
// 2. Array ko bina reverse() method use kiye ulta (Reverse) karein
// ==========================================
const originalArr =[9,4,5,6,7,8];
const reversedArr = [];

for (let i = originalArr.length - 1; i >= 0; i--) {
  reversedArr.push(originalArr[i]);
}
console.log("Reversed Array:", reversedArr); // Output: [5, 4, 3, 2, 1]


// ==========================================
// 3. Array mein se duplicate elements hatayein (Remove Duplicates)
// ==========================================
const duplicateArr =[1,2,34];

const uniqueArr = [...new Set(duplicateArr)];
console.log("Unique Array:", uniqueArr); // Output: [10, 20, 30, 40, 50]


// ==========================================
// 4. Array ke sabhi numbers ka total sum (jod) nikalein (reduce use karke)
// ==========================================
const marks =[4,5,7,8,9];

const totalMarks = marks.reduce((acc, current) => acc + current, 0);
console.log("Total Marks:", totalMarks); // Output: 395


// ==========================================
// 5. Sirf Even (sam) numbers ko filter karke naya array banayein
// ==========================================
const mixedNumbers =[2,3,45,6];

const evenNumbers = mixedNumbers.filter((num) => num % 2 === 0);
console.log("Even Numbers:", evenNumbers); // Output: [22, 44, 66]


// ==========================================
// 6. Array mein second largest (doosra sabse bada) number dhundhein
// ==========================================
const scores =[4,5,6,76,7,8,9];

// Pehle unique values nikal kar descending order mein sort karein
const sortedScores = [...new Set(scores)].sort((a, b) => b - a);
console.log("Second Largest:", sortedScores[1]); // Output: 40


// ==========================================
// 7. Nested array ko single flat array mein badlein
// ==========================================
const nestedArr = [1, [2, 3], [4, [5, 6]]];

const flatArr = nestedArr.flat(Infinity);
console.log("Flat Array:", flatArr); // Output: [1, 2, 3, 4, 5, 6]


// ==========================================
// 8. Check karein ki array mein koi specific element maujood hai ya nahi
// ==========================================
const fruits = ["apple", "banana", "mango", "orange"];

const hasMango = fruits.includes("mango");
console.log("Is Mango present?:", hasMango); // Output: true

/* ============================================================================
Question 1: Print Array in Reverse Order Recursively
Ek array 'arr' aur uska size 'n' diya gaya hai. Recursion ka use karke 
array ke elements ko reverse order mein single line mein print karein.
Example: Input: [1, 2, 3, 4] -> Output: 4 3 2 1
============================================================================ */
function printReverse(arr, i) {
  if (i < 0) return; // Base case
  process.stdout.write(arr[i] + (i > 0 ? ' ' : ''));
  printReverse(arr, i - 1);
}
// Test Q1:
// printReverse([1, 2, 3, 4], 3); // Output: 4 3 2 1


/* ============================================================================
Question 2: Sum of Array Elements using Recursion
Ek array 'arr' aur size 'n' diya gaya hai. Recursion ka use karke 
array ke sabhi elements ka sum (total) return karein.
Example: Input: [10, 20, 30, 40] -> Output: 100
============================================================================ */
function sumArray(arr, i, n) {
  if (i === n) return 0; // Base case
  return arr[i] + sumArray(arr, i + 1, n);
}
// Test Q2:
// console.log(sumArray([10, 20, 30, 40], 0, 4)); // Output: 100


/* ============================================================================
Question 3: Find Maximum Element in an Array Recursively
Ek array 'arr' diya gaya hai. Bina kisi loop ke, recursion ki madad se 
array ka sabse bada (maximum) element find karein.
Example: Input: [3, 9, 2, 15, 6] -> Output: 15
============================================================================ */
function findMax(arr, i, n) {
  if (i === n - 1) return arr[i]; // Base case: last element
  let maxInRest = findMax(arr, i + 1, n);
  return Math.max(arr[i], maxInRest);
}
// Test Q3:
// console.log(findMax([3, 9, 2, 15, 6], 0, 5)); // Output: 15


/* ============================================================================
Question 4: Check if Array is Sorted (Ascending Order)
Recursion ka use karke check karein ki diya gaya array ascending order 
(chote se bada) mein sorted hai ya nahi. True ya False return karein.
Example: Input: [1, 2, 5, 8] -> Output: true
         Input: [1, 4, 2, 8] -> Output: false
============================================================================ */
function isSorted(arr, i, n) {
  if (i === n - 1 || n === 0) return true; // Base case
  if (arr[i] > arr[i + 1]) return false;
  return isSorted(arr, i + 1, n);
}
// Test Q4:
// console.log(isSorted([1, 2, 5, 8], 0, 4)); // Output: true


/* ============================================================================
Question 5: Find First Index of a Target Element
Ek array 'arr' aur ek 'target' value di gayi hai. Recursion ka use karke 
array mein 'target' jahan pehli baar aata hai uska index return karein. 
Agar element nahi milta hai, toh -1 return karein.
Example: Input: arr =, target = 2 -> Output: 1
============================================================================ */
function firstIndex(arr, i, n, target) {
  if (i === n) return -1; // Base case: target nahi mila
  if (arr[i] === target) return i; // Target mil gaya
  return firstIndex(arr, i + 1, n, target);
}
// Test Q5:
// console.log(firstIndex([4, 2, 7, 2, 9], 0, 5, 2)); // Output: 1
