//Remove subarray that has the largest element 


let arr = [
  [1, 2, 3],
  [4, 9, 6],
  [7, 8, 5]
];

let max = 0;


for(let row of arr){
    for(let num of row){
        if(num>max){
            max = num;
            index=arr.indexOf(row);
        }
    }
}


console.log(index,max)
let res  = arr.splice(index,1)
console.log(res)
console.log(arr)