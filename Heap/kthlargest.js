//kth largest elemnt in an array using heap;

class MinHeap{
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

        while(index>0 && this.heap[parent]>this.heap[index]){
            [this.heap[parent],this.heap[index]]=[this.heap[index],this.heap[parent]];
            index=parent;
            parent = this.getParent(index)
        }
    }
    heapifyDown(index){
        let smallest= index;
        let left = this.getLeft(index);
        let right = this.getRight(index);

        if(left<this.heap.length && this.heap[left]<this.heap[smallest]){
            smallest=left
        }
        if(right<this.heap.length && this.heap[right]<this.heap[smallest]){
            smallest=right
        }

        if(smallest!==index){
            [this.heap[smallest],this.heap[index]]=[this.heap[index],this.heap[smallest]];
            this.heapifyDown(smallest)
        }
    }
    display(){
        console.log(this.heap)
    }
    size(){
        return this.heap.length
    }
    top(){
        return this.heap[0]
    }
    extractMin(){
        if(this.heap.length===0) return null;
        if(this.heap.length===1) return this.heap.top();

        let root = this.heap[0];
        this.heap[0]=this.heap.pop();
        this.heapifyDown(0)
        return root
    }
}

function findKthLargest(nums,k){

    const minHeap = new MinHeap();
    for(let n of nums){
        minHeap.insert(n)

        if(minHeap.size()>k){
        minHeap.extractMin()
    }

    }


    
    return minHeap.top();
}


const nums = [3,2,3,1,2,4,5,5,6];
const k = 4;
console.log(`The ${k}th largest element is:`, findKthLargest(nums, k));
