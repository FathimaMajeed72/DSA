// return the position where the element is inserted in the sorted array

function insertAt(arr,value){
    let left = 0;
    let right = arr.length-1;

    while(left<=right){
        let mid = Math.floor((left+right)/2)

        if(arr[mid]===value) return mid;
        if(arr[mid]<value){
            left = mid+1;
        }else{
            right=mid-1
        }
    }
    return left;
}
let arr = [1,4,7,9,10];


console.log(insertAt(arr,5))

console.log(insertAt(arr,8))

console.log(insertAt(arr,3))

console.log(insertAt(arr,4))


