//Bubble Sort - Decreasing Order -Number of swaps

let arr = [6,2,8,1,9,4,3,5,7];

let n= arr.length;

let swapped;
let swaps =0



for(let i=0 ; i<n-1; i++){
    swapped =false
    for(let j=0;j<n-i-1;j++){
        if(arr[j]<arr[j+1]){
            let temp = arr[j];
            arr[j] = arr[j+1];
            arr[j+1]=temp
            swapped=true
            swaps++;
        }
    }
    if(swapped===false){
        break;
    }
}

console.log(arr);
console.log("Number of swaps:",swaps);





















//This one is slightly more efficient than the plain nested-loop version because it can exit early if the array gets sorted before all passes are done.

// let swapped;

// do{
//     swapped = false;
//     for(let i=0;i<n-1;i++){
//         if(arr[i]>arr[i+1]){
//             [arr[i],arr[i+1]] =[arr[i+1],arr[i]];
//             swapped = true;

//         }
//     }
//     n--;

// }while(swapped)


// console.log(arr)

