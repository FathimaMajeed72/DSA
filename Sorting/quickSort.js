
let arr = [6,2,8,1,9,4,3,5,7];
let n= arr.length;


function quickSort(arr){
    let pivot = arr[0];
    let left=[];
    let right =[]
    if(arr.length<=1) return arr

    for(let i=1;i<arr.length;i++){
        if(arr[i]<=pivot){
            left.push(arr[i])
        }else{
            right.push(arr[i])
        }
    }

    return quickSort(left).concat([pivot]).concat(right)
}

console.log(quickSort(arr))


















// function quickSort(arr,start,end){
//     if(start<end){
//         let pivot = partition(arr,start,end);
//         quickSort(arr,start,pivot-1);
//         quickSort(arr,pivot+1,end)
//     }
//     return arr;
// }

// function partition(arr,lb,ub){
//     let pivot = arr[lb];
//     let start=lb;
//     let end = ub
//     while(start<end){
//         while(arr[start]<=pivot){
//             start++;
//         }
//         while(arr[end]>pivot){
//             end--;
//         }
//         if(start<end){
//             let temp = arr[start];
//             arr[start]=arr[end];
//             arr[end] = temp
//         }
//     }
//     let temp = arr[lb];
//     arr[lb]=arr[end];
//     arr[end]=temp
//     return end;
// }

// console.log(quickSort(arr,0,n-1))

