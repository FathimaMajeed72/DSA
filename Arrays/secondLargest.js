let arr = [4,5,6,7,8,9,10,23];


let first = -Infinity;
let second = -Infinity;


for(let i=0;i<arr.length;i++){
    if(arr[i]>first){
        second = first;
        first = arr[i]
    }else if(arr[i]>second && arr[i]<third){
        second = arr[i]
    }
}


let res = second===-Infinity?null:second;

console.log(res)