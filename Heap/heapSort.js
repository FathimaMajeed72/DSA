class HeapSort{
    heapify(arr,n,i){
        let smallest =i;
        let left= 2*i+1;
        let right = 2*i+2;
        if(left<n && arr[left]<arr[smallest]){
            smallest = left
        }
        if(right<n && arr[right]<arr[smallest]){
            smallest = right
        }

        if(smallest!==i){
            [arr[smallest],arr[i]]= [arr[i],arr[smallest]]
            this.heapify(arr,n,smallest)
        }

    }
    sort(arr){
        let n = arr.length;
        for(let i=Math.floor(n/2)-1;i>=0;i--){
            this.heapify(arr,n,i)
        }

        for(let i=n-1;i>0;i--){
            [arr[0],arr[i]] = [arr[i],arr[0]];
            this.heapify(arr,i,0)
        }
    }
}
const sorter = new HeapSort()
let arr=[12, 11, 13, 5, 6, 7];
console.log("Original Array: ",arr)
let sorted = sorter.sort(arr)
console.log("Sorted Array (Descending): ",arr)


// class HeapSort{
//     heapify(arr,n,i){
//         let largest = i;
//         let left = 2*i+1;
//         let right = 2*i+2;
//         if(left<n && arr[left]>arr[largest]){
//             largest = left;
//         }
//         if(right<n && arr[right]>arr[largest]){
//             largest = right;
//         }
//         if(largest!==i){
//             [arr[i],arr[largest]]= [arr[largest],arr[i]];
//             this.heapify(arr,n,largest)
//         }
//     }
//     sort(arr){
//         let n = arr.length;

//         for(let i= Math.floor(n/2)-1;i>=0;i--){
//             this.heapify(arr,n,i)
//         }

//         for(let i=n-1;i>0;i--){
//             [arr[0],arr[i]] = [arr[i],arr[0]];

//             this.heapify(arr,i,0)
//         }

//         return arr;
//     }
// }
// const sorter = new HeapSort();
// const arr = [12, 11, 13, 5, 6, 7];
// console.log("Original Array:", arr);
// const sortedArr = sorter.sort(arr);
// console.log("Sorted Array (Ascending):", sortedArr);