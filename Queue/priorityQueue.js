class PriorityQueue{
    constructor(){
        this.queue=[];
    }
    enqueue(element,priority){
        let queueElement ={element,priority};
        let added = false
        for(let i=0;i<this.queue.length;i++){
            if(queueElement.priority<this.queue[i].priority){
                this.queue.splice(i,0,queueElement)
                added=true;
                break;
            }
        }
        if(added===false){
            this.queue.push(queueElement)
        }
    }
    dequeue(){
        if(this.isEmpty()){
            console.log("Priority queue is empty");
            return;
        }
        return this.queue.shift()
    }
    peek(){
        if(this.isEmpty()){
            console.log("Priority queue is empty");
            return;
        }
        return this.queue[0];
    }
    size(){
        return this.queue.length
    }
    isEmpty(){
        return this.size()===0
    }
    print(){
        let res =[];

        for(let i=0;i<this.queue.length;i++){
            res.push(`${this.queue[i].element} (p:${this.queue[i].priority})`)
        }

        console.log(res.join("->"))
    }
}

const pq = new PriorityQueue();
pq.enqueue("Task A",2);
pq.enqueue("Task C",1);
pq.enqueue("Task B",3);

pq.print()

pq.dequeue();

pq.print()