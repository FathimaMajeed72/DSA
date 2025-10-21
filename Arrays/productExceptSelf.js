function productExceptSelf(arr){
    let res =[];
    
    let prefix=1;
    for(let i=0;i<arr.length;i++){
        res[i] = prefix;
        prefix *= arr[i]
    }
    
    let suffix =1;
    for(let i =arr.length-1;i>=0;i--){
       res[i] *= suffix;
       suffix *= arr[i]
    }
    
    
    return res
}




let arr = [1,2,3,4]

console.log(productExceptSelf(arr))