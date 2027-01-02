// let arr = [
//     {id: 101,
//         title: "Sathi",
//         amount: 1000,
//         category: "Food"
//     },
//         {id: 102,
//         title: "Hathi",
//         amount: 2000,
//         category: "Travel"
//     },
//         {id: 103,
//         title: "Triveni",
//         amount: 3000,
//         category: "Bills"
//     },
//        {id: 103,
//         title: "Triveni",
//         amount: 3000,
//         category: "Food"
//     }

// ];

// let res = arr.reduce((totalBill, item) => totalBill + item.amount, 0)
// console.log(res);

// function checkcatofry(item){
//    if(item.category === "Food"){
//     return true;
//    }
//    return false;
// }

// let fil = arr.filter(checkcatofry);
// console.log(fil);

// let resFilter = arr.filter((item) => item.id !== 101);
// console.log(resFilter);

// // dynamic 
// let form = document.getElementById("expense-tracker")
//  let btn= document.getElementById("submit-btn");
//  let amount = document.getElementById("amount");
//  let title = document.getElementById("title")
// let category = document.getElementById("category")
//  form.addEventListener("submit", function(e){
//     e.preventDefault();
//     let obj = {
//         id: Date.now(),
//         title: title.value,
//         amount: Number(amount.value),
//         category: category.value
//     }

//     console.log(empArr.push(obj));
//     render();
//     form.reset();
//  });


// let list = document.getElementById("list")
// let empArr = [];

// function render(){
//    list.innerHTML = "";
// empArr.forEach((item) => {
//     let li = document.createElement("li");
//     li.textContent = `${item.title} - ${item.amount} - ${item.category}`

//     let delBtn = document.createElement("button");
//     delBtn.textContent = "DELETE"

//     li.appendChild(delBtn);
//     list.appendChild(li);
// })

// }

// list.addEventListener("click", function(e){
    
// })

let form = document.getElementById("");
let title = document.getElementById("");
let list = document.getElementById("");
let amount = document.getElementById("");
let category = document.getElementById("");
let btn = document.getElementById("");

let expenseTracker = document.getElementById("");

let arr = [];

form.addEventListener("submit", function(e){
    e.preventDefault()

    list.innerHTML = "";



arr.forEach((item) => {
    let li = document.createElement("li");
    li.textContent = `${item.title} - ${item.amount} - ${item.category}`;

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    
    li.appendChild("delBtn");
    list.appendChild("li");

})


});


function sortStudents(arr) {
    return arr
        .map(student => student[0].replace(/\s+/g, ''))
        .sort();
}


function pigLatin(word) {
  // Check karein agar pehla letter vowel hai
  if (/^[aeiou]/i.test(word)) {
    return word + "way";
  }

  // Shuru ke saare consonants (first vowel se pehle tak) nikalen
  const consonantCluster = word.match(/^[^aeiou]*/i)[0];
  const restOfWord = word.slice(consonantCluster.length);

  return restOfWord + consonantCluster + "ay";
}

// VS Code mein test karne ke liye examples:
console.log(pigLatin("apple")); // Output: appleway
console.log(pigLatin("hello")); // Output: ellohay
console.log(pigLatin("glove")); // Output: oveglay
function toSnakeCase(str) {
  // Har capital letter se pehle '_' lagayein aur poore string ko lowercase kar dein
  return str.replace(/([A-Z])/g, '_$1').toLowerCase();
}

// Test cases:
console.log(toSnakeCase("helloWorld"));         // Output: hello_world
console.log(toSnakeCase("convertToSnakeCase")); // Output: convert_to_snake_case
console.log(toSnakeCase("javascript"));         // Output: javascript

