class CircularQueue{
    constructor(size){
        this.queue=new Array(size)
        this.size=size;
        this.front=-1;
        this.rear=-1
    }
    enqueue(element){
        if(this.front===(this.rear+1)%this.size)
        if(this.front===-1){
            this.front=0
        }
        this.rear = (this.rear+1)%this.size;
        this.queue[this.rear]=element

    }
    dequeue(){
        if(isEmpty()){
            return "Empty Queue"
        }
        let removed = this.queue[this.front];
        if(this.front === this.rear){
            this.front=-1;
            this.front=-1
        }else{
            this.front= (this.front+1)%this.size
        }
        

    }
    peek(){
        if(isEmpty()){
            return "Empty Queue"
        }
        return this.queue[this.front]
    }
    isEmpty(){
        return this.front===-1
    }
    isFull(){
        return this.front === (this.rear+1)%this.size
    }
    print(){
        if (this.front === -1) {
        console.log("Queue is empty!");
        return;
        }

        let elements = [];
        let i = this.front;
        while (i !== this.rear) {
        elements.push(this.queue[i]);
        i = (i + 1) % this.size;
        }
        elements.push(this.queue[this.rear]);
        console.log("Queue:", elements.join(' -> '));
    }
    
}

const queue = new CircularQueue(5);

queue.enqueue(10);
queue.enqueue(20);
queue.enqueue(30);
queue.enqueue(40);
queue.enqueue(50);

queue.print(); 

queue.dequeue(); 
queue.dequeue(); 

queue.print(); 

queue.enqueue(60); 
queue.enqueue(70); 

queue.print(); 

queue.dequeue(); 

queue.print();