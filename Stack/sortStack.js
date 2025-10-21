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


function sortStack(stack){
    let temp = new Stack();
    while(!stack.isEmpty()){
        let current = stack.pop();
        while(!temp.isEmpty()&&temp.peek()<current){
            stack.push(temp.pop())
        }
        temp.push(current);        
    }
    while(!temp.isEmpty()){
        stack.push(temp.pop())
    }
}

function deleteStack(value){
    let temp = new Stack()
    let current ;
    do{
        current = stack.pop();
        temp.push(current)
    }while(current!==value);
    temp.pop();
    while(!temp.isEmpty()){
        stack.push(temp.pop())
    }
}


const stack = new Stack();



stack.push(90);
stack.push(20);
stack.push(60);
stack.push(40);

stack.print()

deleteStack(20)

stack.print()

sortStack(stack)

stack.print()




