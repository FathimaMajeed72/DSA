class MinToMaxHeap{
    convertMinToMax(arr){
        let n = arr.length;

        for(let i=Math.floor((n/2)-1);i>=0;i--){
            this.heapify(arr,n,i)
        }
    }
    heapify(arr,n,index){
        let largest = index;
        let left = 2*index+1;
        let right= 2*index+2;

        if(left<n && arr[left]>arr[largest]){
            largest = left
        }

        if(right<n && arr[right]>arr[largest]){
            largest = right
        }

        if(largest!==index){
            [arr[largest],arr[index]] = [arr[index],arr[largest]] ;
            this.heapify(arr,n,largest)
        }
    }
}

const converter = new MinToMaxHeap()
let arr = [10, 15, 20, 40, 30, 50]

console.log("Min Heap:",arr);

converter.convertMinToMax(arr);

console.log("Max Heap:",arr);