// //Find combinations of numbers in an array that sum to 5 


// function combinations(arr,target,start=0,combo=[],res=[]){
//     if(target === 0 ){
//         res.push([...combo]);
//         return
//     }

//     if(target<0) return

//     for(let i=start; i<arr.length ; i++){
//         combo.push(arr[i]);
//         combinations(arr,target-arr[i],i,combo,res);
//         combo.pop()
//     }

//     return res
// }


// let arr = [1,2,3,4,5,6]

// console.log(combinations(arr,5))




//Find combinations of numbers that sum to 5 

function combinations(target,start=1,combo=[],res=[]){
    if(target===0){
        res.push([...combo]);
        return
    }
    for(let i =start ;i<=target;i++){
        combo.push(i);
        combinations(target-i,i,combo,res);
        combo.pop();
    }

    return res
}


console.log(combinations(5));
console.log(combinations(10));