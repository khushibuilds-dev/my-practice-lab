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