function longestPrefix(arr){
    let prefix = arr[0];

    for(let i=0;i<arr.length;i++){
        while(arr[i].indexOf(prefix)!==0){
            prefix = prefix.slice(0,-1);
        }
    }
    return prefix
}



let arr = ["flower","flow","flight"]


console.log(longestPrefix(arr))