class Node{
    constructor(value){
        this.data = value;
        this.next = null
    }
}

class Stack{
    constructor(){
        this.top=null;
    }
    push(element){
        let newNode = new Node(element);
        newNode.next=this.top;
        this.top=newNode
    }
    pop(){
        if(this.isEmpty()){
            return "Stack is empty"
        }
        let popped = this.top.data;
        this.top = this.top.next
        return popped
    }
    peek(){
        if(this.isEmpty()){
            return "Stack is empty"
        }
        return this.top.data
    }
    isEmpty(){
        return this.top===null;
    }
    size(){
        let count =0;
        let current = this.top;

        while(current){
            count++;
            current = current.next
        }
        return count

    }
    print(){
        let res ="";
        let current = this.top;
        while(current){
            res=current.data+" "+res
            current = current.next
        }

        console.log(res)

    }
}

const stack = new Stack();

stack.push(10);
stack.push(50)
stack.push(30);
stack.push(20);

console.log(stack.size())

stack.print()

console.log(stack.pop());

stack.print()

console.log(stack.peek());
