let arr = [1,2,3,4,1,2,1,5,5,1,2,3,4,5];

let left = 0;
let right = 1;
let start =0;
let length ;
let largest = 0;
let longest = "";

while(right<=arr.length){
    if(right===arr.length-1||arr[right]<=arr[right-1]){
        length=right-left;
        if(length>largest){
            largest = length;
            longest = arr.slice(left,right)
        }
        left = right;
    }
    right++;
}

console.log({largest,longest})
