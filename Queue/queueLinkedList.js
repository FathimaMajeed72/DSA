class Node{
    constructor(value){
        this.data=value;
        this.next=null;
    }
}

class Queue{
    constructor(){
        this.front = null;
        this.rear =null;
        this.size=0;
    }
    enqueue(element){
        let newNode = new Node(element);
        if(this.isEmpty()){
            this.front=newNode
            this.rear=newNode
        }else{
            this.rear.next=newNode;
            this.rear=newNode;
        }
        this.size++;
    }
    dequeue(){
        if (this.isEmpty()) {
            return null; 
        }
        let removed = this.front;
        this.front=this.front.next;
        if(this.front===null){
            this.rear=null
        }
        this.size--;
    }
    peek(){
        if(this.isEmpty()){
            return null
        }
        return this.front.data
    }
    isEmpty(){
        return this.size===0
    }
    size(){
        return this.size;
    }
    print(){
        let current = this.front;
        let res =""
        while(current){
            res+=current.data+" ";
            current = current.next;
        }
        console.log(res)
    }
}

const que = new Queue()

que.enqueue(40);
que.enqueue(50);
que.enqueue(80);
que.enqueue(20);
que.enqueue(10);
que.enqueue(90);

que.print()

que.dequeue()
que.print()

que.dequeue()
que.print()


console.log(que.peek())