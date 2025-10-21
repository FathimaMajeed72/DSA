class DoubleEndedQueue{
    constructor(){
        this.queue=[];
    }
    addfront(value){
        this.queue.unshift(value)
    }
    addRear(value){
        this.queue.push(value)
    }
    removeFront(){
        if(this.isEmpty()){
            console.log("Deque is empty");
            return;
        }
        return this.queue.shift()
    }
    removeRear(){
         if(this.isEmpty()){
            console.log("Deque is empty");
            return;
        }
        return this.queue.pop()
    }
    isEmpty(){
        return this.size()===0
    }
    size(){
        return this.queue.length;
    }
    print(){
        let result ="";
        for(let i=0;i<this.queue.length;i++){
            result+=this.queue[i]+" "
        }
        console.log(result)
    }
}


const deque = new DoubleEndedQueue();

deque.addfront(10);
deque.addfront(20);
deque.addfront(30);
deque.print()

deque.addRear(40)
deque.addRear(50)
deque.addRear(60)
deque.print()

deque.removeFront()
deque.print()

deque.removeRear()
deque.print()