class Stack{
    constructor(){
        this.stack=[];
        this.minStack=[]
    }
    push(element){
        this.stack.push(element);
        if(this.minStack.length===0||element<=this.minStack[this.minStack.length-1]){
            this.minStack.push(element)
        }
    }

    pop(){
        let val = this.stack.pop()
        if(this.minStack[this.minStack.length-1]===val){
            this.minStack.pop()
        }
    }

    getMin(){
        return this.minStack[this.minStack.length-1]
    }
    print(){
        console.log("Stack : ",this.stack.join(" "))
        console.log("Min Stack : ",this.minStack.join(" "))
    }
}


const stack = new Stack();

stack.push(11);
stack.push(91)
stack.push(9);
stack.push(98)
stack.push(3);
stack.push(1)

stack.print()

stack.pop()

stack.print()


console.log("minimum element:",stack.getMin())

