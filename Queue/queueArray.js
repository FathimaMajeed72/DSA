class Queue{
    constructor(){
        this.queue=[]
    }
    enqueue(element){
        this.queue.push(element)
    }
    dequeue(){
        if(this.isEmpty()){
            return "Queue is Empty"
        }
        return this.queue.shift();
    }
    peek(){
        if(this.isEmpty()){
            return "Queue is Empty"
        }
        return this.queue[0];
    }
    isEmpty(){
        return this.size()===0;
    }
    size(){
        return this.queue.length;
    }
    print(){
        console.log(this.queue.join(" "))
    }
}

const que = new Queue()

que.enqueue(50);
que.enqueue(70);
que.enqueue(10);
que.enqueue(80);
que.enqueue(20);
que.enqueue(90);

que.print()

que.dequeue();
que.print()

console.log(que.peek())