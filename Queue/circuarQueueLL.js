class Node{
    constructor(value){
        this.data = value;
        this.next = null;
    }
}
class CircularQueue{
    constructor(){
        this.front =null;
        this.rear = null;
    }
    enqueue(value){
        let newNode=new Node(value)
        if(this.front===null){
            this.front =this.rear= newNode;
            this.rear.next = this.front;
        }else{ 
            this.rear.next=newNode;
            this.rear=newNode;
            this.rear.next=this.front
        }
    }
    dequeue(){
        if(this.front===null){
            console.log("Queue is empty")
        }else{
            if(this.front===this.rear){
                this.front=this.rear=null
            }else{
                let value = this.front;
                this.front=this.front.next;
                this.rear.next=this.front
            }
        }
        return value;
    }
    peek(){
        if (!this.front) {
            console.log("Queue is empty");
            return null;
        }
        return this.front.data;
    }
    print(){
        let current = this.front;
        let res =""
        do{
            res+=current.data+"->"
            current = current.next
        }while(current && current!==this.front)
        res+="front"
        console.log(res)
    }
}

let cq = new CircularQueue()
cq.dequeue()
cq.enqueue(10)
cq.enqueue(20)
cq.enqueue(30)
cq.enqueue(40)
cq.print()
cq.enqueue(50)
cq.print()

cq.dequeue()
cq.print()

console.log(cq.peek())