class MaxHeap{
    constructor(){
        this.heap=[]
    }
    getParent(i){
        return Math.floor((i-1)/2)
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
    insert(value){
        this.heap.push(value);
        this.heapifyUp(this.heap.length-1)
    }
    heapifyUp(index){
        let parent = this.getParent(index);

        while(index>0 && this.heap[parent]<this.heap[index]){
            [this.heap[parent],this.heap[index]]=[this.heap[index],this.heap[parent]];
            index=parent;
            parent = this.getParent(index)
        }
    }
    heapifyDown(index){
        let largest= index;
        let left = this.getLeft(index);
        let right = this.getRight(index);

        if(left<this.heap.length && this.heap[left]>this.heap[largest]){
            largest=left
        }
        if(right<this.heap.length && this.heap[right]>this.heap[largest]){
            largest=right
        }

        if(largest!==index){
            [this.heap[largest],this.heap[index]]=[this.heap[index],this.heap[largest]];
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

maxHeap.insert(50);

console.log("Max Heap after inserting 50");
maxHeap.display();

maxHeap.insert(25);

console.log("Max Heap after inserting 25");
maxHeap.display();