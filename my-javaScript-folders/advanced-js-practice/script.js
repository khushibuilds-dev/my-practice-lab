const products = [
    {name : "laptop", price : 30000},
    {name : "mobile", price : 20000},
    {name : "tablet", price : 15000},
    {name : "desktop", price : 40000}
];
const filteredProducts = products.filter((product) => product.price > 10000);
const productNames = filteredProducts.map((product) => product.name);
console.log(productNames);
const totalPrice = products.reduce((totalPrice, product) => totalPrice + product.price, 0);
console.log(totalPrice);

const order = ["pizza", "burger", "pasta", "salad", "ice cream", "maggi"];
// promise practice
function orderFood(food) {
    return new Promise((resolve, reject) => {
        console.log("Order received for " + food);
        setTimeout(() => {
        if(order.includes(food)) {
            resolve(`your ${food} is ready`);
        } else {
            reject(`Sorry, we are out of ${food}`);
        };
        }, 2000);
    });
}

const foodOrder = orderFood("burger");
foodOrder.then((msg) => {
    console.log(msg);
})
.catch((err) => {
    console.error(err);
});

//ATM Cash withdrawal system
function pinVerify(pin) {
    return new Promise((resolve, reject) => {
        setTimeout(() =>{
        if(pin === 1234) {
            resolve("Pin verified successfully");
        } else {
            reject("Invalid pin");
        }
    }, 2000);
    })
}

function withdrawCash(amount) {
    return new Promise((resolve, reject) => {
        let balance = 10000;
        console.log("enter your amount to withdraw");
        if(amount <= balance) {
            setTimeout(() => {
                resolve(`Cash withdrawal of ${amount} successfuly. Your balance is ${balance - amount}`);
            }, 2000);
        } else{
            setTimeout(() => {
                reject("Insufficient balance");
            }, 2000);
        };
    });

};

pinVerify(1234)
.then((msg) => {
    console.log(msg);
    return withdrawCash(5000);
})
.then((msg) => {
    console.log(msg);
})
.catch((err) => {
    console.error(err);
});
// Loading social media dashboard data 

/* ============================================================================
 * QUESTION 1: Event Loop & Execution Order (Output Prediction)
 * What will be logged to the console and in what order?
 * ============================================================================ */

console.log('1: Start');

setTimeout(() => {
  console.log('2: Timeout');
}, 0);

Promise.resolve().then(() => {
  console.log('3: Promise');
});

console.log('4: End');

/*
 * ANSWER 1:
 * Output Order:
 * 1: Start
 * 4: End
 * 3: Promise
 * 2: Timeout
 *
 * Explanation:
 * Synchronous code runs first ('1: Start', '4: End').
 * Microtasks (Promises) have higher priority than Macrotasks (setTimeout),
 * so '3: Promise' executes before '2: Timeout'.
 */


/* ============================================================================
 * QUESTION 2: Closures & Block Scope
 * Fix the code below so it prints 0, 1, 2 instead of 3, 3, 3.
 * ============================================================================ */

// Broken Code:
for (var i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i);
  }, 1000);
}

/*
 * ANSWER 2:
 * Approach A (Modern ES6): Use 'let' instead of 'var' to create block scope.
 */
for (let i = 0; i < 3; i++) {
  setTimeout(function () {
    console.log(i); // Prints 0, 1, 2
  }, 1000);
}

/*
 * Approach B (ES5 Closure): Use an IIFE to capture the current value of 'i'.
 */
for (var i = 0; i < 3; i++) {
  (function (index) {
    setTimeout(function () {
      console.log(index); // Prints 0, 1, 2
    }, 1000);
  })(i);
}


/* ============================================================================
 * QUESTION 3: Array Flattening (Algorithm / Recursion)
 * Write a function to flatten a nested array without using Array.prototype.flat().
 * Example: flattenArray([1, [2, [3, 4], 5]]) => [1, 2, 3, 4, 5]
 * ============================================================================ */

function flattenArray(arr) {
  let result = [];

  for (let item of arr) {
    if (Array.isArray(item)) {
      // Recursively flatten nested arrays and merge
      result = result.concat(flattenArray(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

/*
 * ANSWER 3:
 * console.log(flattenArray([1, [2, [3, 4], 5]])); // [1, 2, 3, 4, 5]
 *
 * Explanation:
 * We iterate through each element. If an element is an array, we recursively
 * call flattenArray on it and concatenate the result. Otherwise, we push it.
 */


/* ============================================================================
 * QUESTION 4: Debounce Implementation (Practical / Polyfill)
 * Implement a debounce function that delays invoking a function until after
 * 'delay' milliseconds have elapsed since the last time it was invoked.
 * ============================================================================ */

function debounce(fn, delay) {
  let timerId;

  return function (...args) {
    // Clear the previous timer if the function is called again within the delay
    clearTimeout(timerId);

    // Set a new timer
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

/*
 * ANSWER 4:
 * Usage Example:
 * const handleSearch = debounce((query) => console.log('Searching:', query), 300);
 * handleSearch('J');
 * handleSearch('JS'); // Only 'Searching: JS' will log after 300ms
 *
 * Explanation:
 * Uses a closure to preserve 'timerId' across multiple calls and preserves
 * the execution context ('this') and arguments ('...args') via fn.apply().
 */


/* ============================================================================
 * QUESTION 5: The 'this' Keyword & Arrow Functions
 * What will the following two methods log?
 * ============================================================================ */

const user = {
  name: 'Aarav',
  regularFunc: function () {
    console.log('Regular:', this.name);
  },
  arrowFunc: () => {
    console.log('Arrow:', this.name);
  },
};

user.regularFunc();
user.arrowFunc();

/*
 * ANSWER 5:
 * Output:
 * Regular: Aarav
 * Arrow: undefined (or empty string in browsers if window.name is "")
 *
 * Explanation:
 * 'regularFunc' is called as a method on 'user', so 'this' refers to 'user'.
 * 'arrowFunc' does not have its own 'this'; it inherits 'this' from its
 * surrounding lexical scope (the global object, where 'name' is undefined).
 */


const items = [
  { name: "Laptop", price: 50000, inStock: true },
  { name: "Mouse", price: 500, inStock: true },
  { name: "Keyboard", price: 1500, inStock: false },
  { name: "Monitor", price: 12000, inStock: true },
  { name: "Headphones", price: 2000, inStock: false }
];

// return a new array with name of only product which has in stcok true and price > 10000

const newArray = items
.filter((product) => product.inStock === true && product.price > 10000)
.map((product) => product.name);
console.log(newArray);

const totalPriceValue = items
.filter((product) => product.inStock)
.reduce((sum, product) => sum + product.price, 0);
console.log(totalPriceValue);





