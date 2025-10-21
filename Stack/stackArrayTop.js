class Stack{
    constructor(){
        this.stack=[];
        this.top =-1
    }
    push(element){
        this.top++;
        this.stack[this.top]=element;
    }
    pop(){
        if(this.isEmpty()){
             return "The stack is empty"
        }
        let popped = this.stack[this.top];
        this.top--;
        return popped      
    }
    peek(){

        if(this.isEmpty()){
            return "The stack is empty"
        }
        return this.stack[this.top]

    }
    isEmpty(){

        return this.top===-1

    }
    size(){

        return this.stack.length;

    }
    print(){

        let res =""
        for(let i=0;i<=this.top;i++){
            res+= this.stack[i]+" "
        }
        console.log(res)
    }
}

const stack = new Stack();



stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);

stack.print()

console.log(stack.pop());

stack.print()

console.log(stack.peek());


