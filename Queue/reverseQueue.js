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
        let removed = this.queue.shift();
        return removed;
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


function reverseQueue(queue){
    let temp=[]
    while(!queue.isEmpty()){
        temp.push(queue.dequeue());
    }
 
    while(temp.length>0){
        queue.enqueue(temp.pop())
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

reverseQueue(que)
que.print()




