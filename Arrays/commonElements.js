let arr1 = [1,2,3,4,5,6];
let arr2 = [4,5,6,7,8,9,10]


let set2 = new Set(arr2)


let res = arr1.filter((num)=>set2.has(num));

console.log(res)