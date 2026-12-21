// Colosure
function outerFunction(){
    let count = 0;
    function innerfunction(){
         count++;
         console.log(`You have clicked ${count} times`);
    }
    return innerfunction;
}

const counter = outerFunction();
counter();
counter();

async function fetchUsername() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await response.json()
        

        const filteredProducts = data
        .filter((user) => user.id<5 )
        .map((user) => user.name);

        console.log(filteredProducts);
    }
    catch(error){
      console.log("Error please do it later", error);
    }
}

fetchUsername();


