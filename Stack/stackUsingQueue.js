class StackUsingQueue{
    constructor(){
        this.q1=[];
        this.q2=[];
    }
    push(value){
        this.q2.push(value);
        while(this.q1.length!==0){
            this.q2.push(this.q1.shift())
        }
        [this.q1,this.q2]=[this.q2,this.q1]
    }
    pop(){
        if(this.isEmpty()){
            console.log("Stack is Empty")
            return
        }
        return this.q1.shift()
    }
    isEmpty(){
        return this.q1.length===0
    }
    size(){
        return this.q1.length;
    }
    peek(){
        if(this.isEmpty()){
            console.log("Stack is Empty")
            return
        }
        return this.q1[0]
    }
    display(){
        let res =""
        for(let i=this.q1.length-1;i>=0;i--){
            res+=this.q1[i]+" "
        }
        console.log(res)
    }
}

const stack = new StackUsingQueue();

stack.push(10);
stack.push(20);
stack.push(30);
stack.push(40);
stack.push(50);
stack.push(60);

stack.display()
stack.pop();

stack.display()

console.log(stack.peek())
stack.display()