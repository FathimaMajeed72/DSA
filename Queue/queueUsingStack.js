class QueueUsingStack{
    constructor(){
        this.stack1=[];
        this.stack2=[];
    }
    enqueue(value){
        while(this.stack2.length!==0){
            this.stack1.push(this.stack2.pop())
        }
        this.stack1.push(value)
    }
    dequeue(){
        if(this.isEmpty()){
            console.log("Queue is empty");
            return;
        }
        if(this.stack2.length===0){
            while(this.stack1.length!==0){
                this.stack2.push(this.stack1.pop())
            }
        }
        return this.stack2.pop()
    }
    isEmpty(){
        return this.stack1.length===0&&this.stack2.length===0
    }
    peek(){
        if(this.isEmpty()){
            console.log("Queue is empty");
            return;
        }
        if(this.stack2.length===0){
            while(this.stack1.length!==0){
                this.stack2.push(this.stack1.pop())
            }
        }
        return this.stack2[this.stack2.length-1]
    }
    size(){
        return this.stack1.length+this.stack2.length;
    }
    display(){
        let res = []
        for(let i=0;i<this.stack1.length;i++){
            res.push(this.stack1[i])
        }
        for(let i=this.stack2.length-1;i>=0;i--){
            res.push(this.stack2[i])
        }
        console.log(...res) 
    }
}


const queue = new QueueUsingStack();

queue.enqueue(10)
queue.enqueue(20)
queue.enqueue(30)
queue.enqueue(40)
queue.enqueue(50)
queue.enqueue(60)

queue.display()

queue.dequeue()

queue.display()

queue.enqueue(70)

queue.display()

console.log(queue.peek())
queue.display()