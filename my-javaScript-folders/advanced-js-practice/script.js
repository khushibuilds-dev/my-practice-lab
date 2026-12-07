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

