let arr =[1,2,3,4,5,6]

let target = 11;
let hashMap = new Map();
let res=[]

for(let i=0;i<arr.length;i++){
    let complement = target-arr[i];
    if(hashMap.has(complement)){
      res =[hashMap.get(complement),i]
    }else{
        hashMap.set(arr[i],i)
    }
}

console.log(res)