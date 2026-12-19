// Async/Await Practice
// chai banana hai 
function boilWater() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Water is boiling....");
        }, 1000);
    });
}
function addTeaLeaves() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("Tea leaves added....");
        }, 3000);
    });
}
async function prepareTea() {
    console.log("Starting to prepare tea...");
    const waterStatus = await boilWater();
    console.log(waterStatus);
    const teaLeavesStatus = await addTeaLeaves();
    console.log(teaLeavesStatus);
    console.log("Tea is ready to serve!");
}

prepareTea();

// Zomato Swiggy order 

function placeOrder(order) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(`Order for ${order} has been placed!`);
        }, 2000);
    });
}


async function  getJoke() {
   let response = await fetch("https://dummyjson.com/c/3029-d29f-4014-9fb4-9e3f8c1b6d4a");
   let data = await response.json();
   console.log(data.setup + " " + data.punchline);

}

getJoke();

// ==========================================
// Q1: What will be the console output of this code? (Event Loop & Execution Order)
// ==========================================
async function test() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}

console.log("3");
test();
console.log("4");

/* 
Answer 1:
Output:
3
1
4
2
Explanation: Synchronous code runs first (3, then 1 inside test). The code after 'await' goes to the Microtask Queue, so '4' prints before '2'.
*/


// ==========================================
// Q2: What does an async function return when returning a normal string?
// ==========================================
async function greet() {
  return "Hello";
}

console.log(greet());

/* 
Answer 2:
Output: Promise { 'Hello' }
Explanation: An async function always wraps its return value inside a Promise.
*/


// ==========================================
// Q3: How do you handle a rejected Promise using async/await?
// ==========================================
function failTask() {
  return Promise.reject("Network Fail");
}

async function run() {
  // Answer 3: Use a try...catch block to handle errors
  try {
    const res = await failTask();
    console.log(res);
  } catch (err) {
    console.log("Error caught:", err); // Output: Error caught: Network Fail
  }
}

run();


// ==========================================
// Q4: How to run two independent async API calls in parallel for faster execution?
// ==========================================
async function fetchAllData() {
  // Answer 4: Use Promise.all() instead of awaiting each call separately
  const [user, posts] = await Promise.all([
    fetch("https://typicode.com").then(r => r.json()),
    fetch("https://typicode.com").then(r => r.json())
  ]);

  console.log(user, posts);
}


// ==========================================
// Q5: Why does 'await' NOT work properly inside a forEach loop? How to fix it?
// ==========================================
const ids = 567
const fakeApi = (id) => new Promise((res) => setTimeout(() => res(`Data ${id}`), 1000));

// Wrong way (forEach does not wait for promises):
ids.forEach(async (id) => {
  const data = await fakeApi(id);
  console.log("forEach:", data);
});
console.log("Loop finished?"); // This prints BEFORE the API data!

/*
Answer 5:
forEach is not promise-aware; it fires all callbacks at once and moves on.
Fix: Use a standard 'for...of' loop for sequential execution.
*/
async function fetchSequentially() {
  for (const id of ids) {
    const data = await fakeApi(id);
    console.log("for...of:", data); // Waits 1 second for each item in order
  }
  console.log("All items fetched!");
}


// ==========================================
// Q6: What happens if you 'await' a non-Promise value (like a number or string)?
// ==========================================
async function checkValue() {
  const result = await 42;
  console.log(result);
}

checkValue();

/*
Answer 6:
Output: 42
Explanation: JavaScript automatically converts non-Promise values into a resolved Promise (Promise.resolve(42)) and pauses the function until the next microtask tick.
*/


// ==========================================
// Q7: What is the difference between 'return promise' vs 'return await promise' inside try...catch?
// ==========================================
async function withoutAwait() {
  try {
    return Promise.reject("Error occurred!"); // Catch block will NOT catch this!
  } catch (err) {
    console.log("Caught in withoutAwait:", err);
  }
}

async function withAwait() {
  try {
    return await Promise.reject("Error occurred!"); // Catch block WILL catch this!
  } catch (err) {
    console.log("Caught in withAwait:", err);
  }
}

/*
Answer 7:
In 'withoutAwait()', the rejected promise is returned directly to the caller, bypassing the local 'catch' block.
In 'withAwait()', the function waits for the promise to settle, throwing the error locally so 'catch' can handle it.
*/


// ==========================================
// Q8: How to implement a timeout if an async API call takes too long?
// ==========================================
async function fetchWithTimeout(apiPromise, timeoutMs) {
  // Answer 8: Use Promise.race() between the API call and a rejecting timer
  const timeoutPromise = new Promise((_, reject) =>
    setTimeout(() => reject(new Error("Request Timed Out!")), timeoutMs)
  );

  try {
    const response = await Promise.race([apiPromise, timeoutPromise]);
    console.log("Success:", response);
  } catch (error) {
    console.log(error.message); // Output: Request Timed Out! (if apiPromise > timeoutMs)
  }
}

