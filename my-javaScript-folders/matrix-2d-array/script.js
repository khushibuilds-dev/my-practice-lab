// Row wise sum

const matrix = [
    [2,3,4],
    [4,5,6],
    [3,2,1]
];
function rowWiseSum(){
    let rowSum = [];
    for(let i=0; i<matrix.length; i++){
       let sum = 0;
       for(let j=0; j<matrix[i].length; j++){
          sum += matrix[i][j];
        }
        rowSum.push(sum);
    }

    return rowSum;
}

console.log(rowWiseSum());

// Diagonal Sum

let n=4;
for(let i=1; i<=n; i++){
    let row = ""

    for(let j=1; i<=i; j++){
        row += "*"
    }
}

function findSumofTargetIndex(arr, t){
   
}