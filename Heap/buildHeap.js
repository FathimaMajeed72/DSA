class MaxHeap{
    constructor(){
        this.heap=[];
    }
    getParent(i){
        return Math.floor((i-1)/2);
    }
    getLeft(i){
        return 2*i+1;
    }
    getRight(i){
        return 2*i+2;
    }
    build(arr){
        this.heap=arr;
        for(let i=Math.floor(this.heap.length/2)-1;i>=0;i--){
            this.heapifyDown(i)
        }
    }
    heapifyDown(index){
        let largest = index;
        let left = this.getLeft(index);
        let right = this.getRight(index);

        if(left<this.heap.length && this.heap[left]>this.heap[largest]){
            largest = left
        }
        if(right<this.heap.length && this.heap[right]>this.heap[largest]){
            largest = right
        }

        if(largest!==index){
            [this.heap[index],this.heap[largest]]=[this.heap[largest],this.heap[index]]
            this.heapifyDown(largest)
        }
    }
    display(){
        console.log(this.heap)
    }
}


const maxHeap = new MaxHeap();
maxHeap.build([20, 15, 30, 40, 10]);

console.log("Max Heap:");
maxHeap.display();
