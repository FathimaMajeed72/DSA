function sum(arr,i=arr.length-1){
    if(i===0) return arr[0];

    return arr[i]+sum(arr,i-1)
}

let arr = [1,2,3,4]

console.log(sum(arr))