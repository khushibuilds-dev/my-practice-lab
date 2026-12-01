function calculate(num1, num2, callback) {

return callback(num1, num2);

}

function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}
function divide(num1, num2) {
    if (num2 === 0) {
        return 0;
    } else{
        return num1 / num2;
    }
}

const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const result = document.getElementById("result");
const addButton = document.getElementById("addButton");
const subtractButton = document.getElementById("subtractButton");
const multiplyButton = document.getElementById("multiplyButton");
const divideButton = document.getElementById("divideButton");

addButton.addEventListener("click", function(){
    const num1 = parseFloat(input1.value);
    const num2 = parseFloat(input2.value);
    const sum = calculate(num1, num2, add);
    result.textContent = sum;
});

subtractButton.addEventListener("click", function(){
    const num1 = parseFloat(input1.value);
    const num2 = parseFloat(input2.value);
    const difference = calculate(num1, num2, subtract);
    result.textContent = difference;
});

multiplyButton.addEventListener("click", function(){
    const num1 = parseFloat(input1.value);
    const num2 = parseFloat(input2.value);
    const product = calculate(num1, num2, multiply);
    result.textContent = product;
});

divideButton.addEventListener("click", function(){
    const num1 = parseFloat(input1.value);
    const num2 = parseFloat(input2.value);
    const quotient = calculate(num1, num2, divide);
    result.textContent = quotient;
});


// // download file
// const downloadButton = document.getElementById("downloadBtn");
// const status = document.getElementById("status");

// function startDownload(callback) {
//   status.textContent = "Downloading... ⏳";

//   setTimeout(function() {
//     status.textContent = "Download Complete! ✅";
//     callback(); 
//   }, 3000);
// }


// function openFile() {
//   document.body.style.backgroundColor = "lightgreen";
// }

// downloadButton.addEventListener("click", function() {
//   startDownload(openFile);
// });



