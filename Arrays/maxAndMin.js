let arr = [4,5,6,7,8,9,10];

let max = arr[0];
let min = arr[0];


for(let i= 0;i<arr.length;i++){
    max = arr[i]>max?arr[i]:max;
    min = arr[i]<min?arr[i]:min;
}


console.log({max,min})