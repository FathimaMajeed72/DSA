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

function reverseStack(s){
    let temp = new Stack();
    while(!stack.isEmpty()){
        temp.push(stack.pop())
    }
    return temp
}


const stack = new Stack();

stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);

console.log("original Stack")

stack.print()

let reversed = reverseStack(stack);

console.log("Reversed Stack")

reversed.print()


