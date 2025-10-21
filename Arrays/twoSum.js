function sum(arr,target){
    let map = new Map()
    if(arr.length===0) return false;
    for(let i=0;i<arr.length;i++){
        let complement = target-arr[i];
        if(map.has(complement)){
            return ([i,map.get(complement)])
        } else{
            map.set(arr[i],i)
        }
    }
    return false;
}


let arr=[1,2,3,4,5,6];
console.log(sum(arr,7));
console.log(sum(arr,12));

