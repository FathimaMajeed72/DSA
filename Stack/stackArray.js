class Stack{
    constructor(){
        this.stack=[];
    }
    push(element){
        this.stack.push(element)
    }
    pop(){
        if(this.isEmpty()){
            return "Stack is empty"
        }
        return this.stack.pop()
    }
    isEmpty(){ 
        return this.size()===0
    }
    peek(){
        if(this.isEmpty()){
            return "Stack is empty"
        }
        return this.stack[this.size()-1]
    }
    size(){
        return this.stack.length;
    }
    print(){
        console.log(this.stack.join(" "))
    }
}


const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);

stack.print()

console.log(stack.pop())

console.log(stack.peek())

stack.print()