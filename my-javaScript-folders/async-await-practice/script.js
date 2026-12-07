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