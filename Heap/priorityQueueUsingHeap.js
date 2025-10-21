class PriorityQueue{
    constructor(){
        this.heap=[];
    }
    enqueue(element,priority){
        let node = {element,priority};
        this.heap.push(node);
        this.heapifyUp(this.heap.length-1)
    }
    heapifyUp(index){
        let parent = Math.floor((index-1)/2);

        while(index>0 && this.heap[parent].priority<this.heap[index].priority){
            [this.heap[parent],this.heap[index]]=[this.heap[index],this.heap[parent]];
            index= parent;
            parent =Math.floor((index-1)/2);

        }
    }
    dequeue(){
        if(this.heap.length===0) return null;
        if(this.heap.length===1) return this.heap.pop();

        let root = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown(0);
        return root;
    }
    heapifyDown(index){
        let largest = index;
        let left = 2*index+1;
        let right= 2*index+2;

        if(left<this.heap.length && this.heap[left].priority>this.heap[largest].priority){
            largest=left
        }
        if(right<this.heap.length && this.heap[right].priority>this.heap[largest].priority){
            largest=right
        }

        if(index!==largest){
            [this.heap[index],this.heap[largest]] = [this.heap[largest],this.heap[index]];
            this.heapifyDown(largest);
        }
    }
    peek(){
        return this.heap[0]||null
    }
    isEmpty(){
        return this.size()===0
    }
    size(){
        return this.heap.length
    }
}



const pq = new PriorityQueue();
pq.enqueue("Task A", 3);
pq.enqueue("Task B", 10);
pq.enqueue("Task C", 5);

console.log("Top element:", pq.peek());  // Task B (priority 1)
console.log("Dequeue:", pq.dequeue());   // Task B
console.log("Dequeue:", pq.dequeue());   // Task C
console.log("Dequeue:", pq.dequeue());   // Task A
console.log("Is empty?", pq.isEmpty());  // true