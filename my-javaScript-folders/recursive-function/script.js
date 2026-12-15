/*
Task 1: Write a recursive function to find the factorial of a given number n.
Task 2: Write a recursive function to find the n-th Fibonacci number in the sequence (0, 1, 1, 2, 3, 5, 8...).
Task 3: Write a recursive function to calculate the sum of all numbers from 1 to n.
Task 4: Write a recursive function to calculate the power of a number (\[x^{y}\]), where x is the base and y is the exponent.
Task 5: Write a recursive function that takes a number n and prints a countdown from n to 0.
Task 6: Write a recursive function that takes a number n and prints numbers from 1 up to n in increasing order.
Task 7: Write a recursive function to find the Greatest Common Divisor (GCD) of two integers using Euclid's algorithm.
Task 8: Write a recursive function to multiply two positive integers a and b without using the multiplication operator (*).
Task 9: Write a recursive function to count the total number of digits in a given integer n.
Task 10: Write a recursive function to calculate the sum of all digits of a given number n.

*/

// Factorial  of a given n

function recursiveFactorial(n){
    if(n===0){
        return 1;
    }

  
    return n * recursiveFactorial(n-1)
}
console.log(recursiveFactorial(5));

//  n-th Fibonacci number in the sequence (0, 1, 1, 2, 3, 5, 8...).
 let num = 5
function fibonacciRecursive(num){
    if(num === 0){      // yaha bat diya hai hai  ki num = 0  hai to fibonaccio  hai
        return 0
    }
    if(num === 1){   // yaha bat diya hai ki num=1 hai to fibonacio 1 hai
        return 1
    }
    
    return fibonacciRecursive(num - 1) + fibonacciRecursive(num-2);   


}

// sumOfFibonacci(n)

function fibonacciNum(num){
    if(num===0){
        return 0;
    }
    if(num === 1){
        return 1;
    }
    return fibonacciNum(num-1) + fibonacciNum(num-2)
}

function fibonacciSum(n){
    if(n===0){
        return 0;
    }
    return fibonacciNum(n) + fibonacciSum(n-1);     // yaha per pahle n per kon konsa num hai ye jane ke liye vo function chalya hai phir sum wala
}
console.log(fibonacciSum(4))


// Recursive sum 1 to nth num
function recursiveNthSum(n){
    if(n<1){
        return 0;
}
    return n + recursiveNthSum(n-1)

}
let result = recursiveNthSum(3)
console.log(result)

// Task 4: Write a recursive function to calculate the power of a number (\[x^{y}\]), where x is the base and y is the exponent.


function decreaseIncreaseRecursion(num){
    if(num === 0){
        return;
    }

    console.log(num)
    decreaseIncreaseRecursion(num-1)      // isme kya ho raha hai ki har bar recursive laut ja raha hai lekin har baar ka ek line pirntt nahi ho raha hai 
                                          // balki vo call stack mai save ho rahi hai or jb n 3 hai to 3 save hai jb 2 hai to 2 save hai
                                          // or jb recursion function kthm ho gya tb vo jo value save ho rahi thi usko print karn suru kar deta hai
                                          // ye LIFO ke anusar print krta hai mtlb jo baad mai vo phle last first or first last mai 
    console.log(num);
}
console.log(decreaseIncreaseRecursion(4));

                                                    /* isily phle 3 print hau or 3 save ho gya ab 2 print hoga or 2 save hoga recusion ke karn or 1 print hoga or save if ke karn 
                                                    recursion fail ho gya or ab jo last mai the usko phle prinet kiya 1 phir 2 phir 3 ko */

// Count Vowels

function countVowel(str){
    if(str === ""){
        return 0;
    }
  if(str[0]==="a" || str[0]==="e" || str[0] === "i" || str[0]=== "o" || str[0]=== "u"){          // ysha se phle letter chekc hoga
    return 1 + countVowel(str.slice(1))                                      //isme kya hoya phle function chlega ek baar hello letter hoga or phle or 1 se kat gaya last tk ab thik 
                                                                          // ab yaha se str change ho gya hai ab yaha se kya hoga hello se str naya ab e se bange or
                                                                           // phir call hoga nya str banega aise hi hota rahega or har baar 1 mai jhota jayega

   } else{
    return 0 + countVowel(str.slice(1))                                      // vahi same lekin agr vo phelee vlwoe nahi hoga to usenahi count karega
   }

}
console.log(countVowel("khushi"));


function recursiveArrSum(arr){
    if(arr.length === 0){
        return 0;
    }

     return arr[0] + recursiveArrSum(arr.slice(1));           // har baar rucsion hone har baar ka phle elemnt ko peech wale se plus kar skte hai
                                                                 // ye hamesa peech se johdta hai jo last mai aya hai use phir upeer  badta hai
}
console.log(recursiveArrSum([1, 2, 4]))


// Maze Unique Path Counter


function recursiveMazeCounter(arr){
   let n = arr.length;
   let m = arr[0].length;
   function helper(row, col){
      if(row>=n || col>= m) return 0;
      if(row === n-1 && col === m-1) return 1;
      
      let right = helper(row, col+1);
      let down = helper(row+1, col);
      return right+ down;
   }

   return helper(0, 0);
}

/*You are given an m x n integer array grid named obstacleGrid. A robot is initially located at the top-left corner, i.e., 
grid[0][0]. The robot tries to move to the bottom-right corner, i.e., grid[m - 1][n - 1]. 
The robot can only move either down or right at any point in time.
An obstacle and space are marked as 1 and 0 respectively in the grid. 
A path that the robot takes cannot include any square that is an obstacle.
Return the number of possible unique paths that the robot can take to reach the bottom-right corner.*/

function obstacleGridMazeCounter(arr){
   let n = arr.length;
   let m = arr[0].length;

   function helper(row, col){
    if(row>=n || col>=m) return 0;

    if(arr[row][col] === 1) return 0;
    if(row === n-1 && col === m-1) return 1;

    let right = helper(row, col+1);
    let down = helper(row+1, col);
    

      return right + down;
    
   }
   return helper(0, 0);
}

// fibonacci Series

function fibonacciSeries(n){
    if(n <= 1) return n;

    return fibonacciSeries(n-1) + fibonacciSeries(n-2);
}
console.log(fibonacciSeries(8));

// simple path finding
/*Problem: You are given an N × M grid. You start at the top-left corner (0, 0) and 
want to reach the bottom-right corner (N-1, M-1). 
You can only move Down or Right. 
Write a JavaScript function countPaths(N, M) that returns the total number of unique paths to reach the destination.
• Example: countPaths(3, 3) should return 6.
• Bonus Challenge: Can you optimize it to run in \(O(N \times M)\) time using dynamic programming? */


function pathfinding(n, m){

let dp = Array.from({length: n}, () => Array(m).fill(0));

dp[0][0] = 1;

for(let row=0; row<n; row++){
    dp[row][0] = 1;
}

for(let col=0; col<m; col++){
    dp[0][col] = 1;
}

for(let row=1; row<n; row++){
    for(let col=1; col<m; col++){
        dp[row][col] = dp[row-1][col] + dp[row][col-1];
    }
}

return dp[n-1][m-1];

}

console.log(pathfinding(3,3));

// Q1: Ek string ko reverse karne ka function likho (e.g., "hello" -> "olleh")
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // Output: "olleh"


// Q2: Check karo ki di gayi string Palindrome hai ya nahi (e.g., "madam" -> true)
function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}
console.log(isPalindrome("madam")); // Output: true


// Q3: Ek array mein se sabse bada (largest) number find karo
function findLargest(arr) {
  return Math.max(...arr);
}
console.log(findLargest([10, 45, 2, 99, 23])); // Output: 99


// Q4: Array ke sabhi numbers ka sum (yog) calculate karo
function sumArray(arr) {
  return arr.reduce((total, num) => total + num, 0);
}
console.log(sumArray([1, 2, 3, 4, 5])); // Output: 15


// Q5: Array mein se duplicate values ko remove karo
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); // Output: [1, 2, 3, 4, 5]


// Q6: Check karo ki diya gaya number Prime (abhajya) hai ya nahi
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log(isPrime(7)); // Output: true
