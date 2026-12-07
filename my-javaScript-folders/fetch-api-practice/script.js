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
