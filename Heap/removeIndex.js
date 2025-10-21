class MaxHeap{
    constructor(){
        this.heap=[]
    }
    build(arr){
        this.heap=arr;
        for(let i=Math.floor(this.heap.length/2)-1;i>=0;i--){
            this.heapifyDown(i)
        }
    }
    insert(val){
        this.heap.push(val);
        this.heapifyUp(this.heap.length-1);
    }
    heapifyDown(index){
        let largest = index;
        let left = 2*index+1;
        let right = 2*index+2;

        if(left<this.heap.length && this.heap[left]>this.heap[largest]){
            largest = left;
        }
        if(right<this.heap.length && this.heap[right]>this.heap[largest]){
            largest = right;
        }
        if(largest!==index){
            [this.heap[index],this.heap[largest]] = [this.heap[largest],this.heap[index]];
            this.heapifyDown(largest)
        }
    }
    heapifyUp(index){
        let parent = Math.floor((index-1)/2);
        while(index>0 && this.heap[parent]<this.heap[index]){
           [this.heap[parent],this.heap[index]]  = [this.heap[index],this.heap[parent]]
           index= parent;
           parent = Math.floor((index-1)/2);
        }

    }
    remove(index){
        if(index>=this.heap.length) return null;

        [this.heap[index],this.heap[this.heap.length-1]]=[this.heap[this.heap.length-1],this.heap[index]];

        let removed = this.heap.pop();

        if(index<this.heap.length){
            this.heapifyDown(index);
            this.heapifyUp(index);
        }

        return removed;
    }
    display(){
        console.log(this.heap);
    }
}

const maxHeap = new MaxHeap();
maxHeap.build([20, 15, 30, 40, 10]);

console.log("Max Heap:");
maxHeap.display();

maxHeap.insert(50)
maxHeap.display();

let removed = maxHeap.remove(5);
console.log("removed:",removed)
maxHeap.display();