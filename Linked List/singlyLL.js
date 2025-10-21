class Node{
    constructor(value){
        this.data = value;
        this.next = null;
    }
}

class Singly{
    constructor(){
        this.head = null;
    }
    addAtBeg(value){
        const newNode = new Node(value);
        if(this.head===null){
            this.head = newNode;
            return;
        }
        newNode.next = this.head;
        this.head = newNode;
    }
    
    
    addAtEnd(value){
      const newNode = new Node(value);
      if(this.head===null){
          this.head = newNode;
          return
      }
      let current = this.head;
      
      while(current.next){
          current = current.next
      }
      current.next = newNode
      
    }
    
    addAtMid(value){
         const newNode = new Node(value);
         let slow = this.head;
         let fast = this.head;
         while(fast&&fast.next){
             slow = slow.next;
             fast = fast.next.next
         }
         let temp = slow.next;
         slow.next = newNode;
         newNode.next = temp;
         
    }
    
    deleteByValue(value){
        if(this.head.data===value){
            this.head = this.head.next;
            return;
        }
        
        let current = this.head;
        while(current.next && current.next.data!==value){
            current=current.next;
        }
        if(current.next){
            current.next = current.next.next
        }
    }
    
    deleteAll(value){
        if(this.head.data===value){
            this.head=this.head.next;
        }
        let current = this.head;
        while(current&&current.next){
            if(current.next.data===value){
                current.next=current.next.next
            }else{
                current = current.next
            }
        }
    }
    
    deleteByIndex(pos){
        let index = -1
        if(pos===0){
            this.head = this.head.next;
            return
        }
        
        let current = this.head;
        
        while(current&&current.next){
            index++;
            if(index===pos-1){
                current.next=current.next.next
            }else{
                current = current.next;
            }
           
        }
    }
    
    deleteMiddle(){
        let slow = this.head;
        let fast = this.head;
        let prev = null;
        while(fast.next&&fast.next.next){
            prev=slow;
            slow=slow.next;
            fast = fast.next.next
        }
        prev.next=slow.next
    }
    
    size(){
        let count = 0
        let current = this.head;
        while(current){
            count++
            current = current.next
        }
        return count
    }
    
    printList(){
        let current = this.head;
        let res =""
        while(current){
            res+=current.data+" -> "
            current=current.next
        }
        res+="null"
        console.log(res)
    }
    
    clearList(){
        this.head = null
    }
}


const list = new Singly();

list.addAtBeg(10);
list.addAtBeg(20);
list.addAtBeg(30);
list.addAtBeg(100);


list.addAtEnd(50);
list.addAtEnd(60);
list.addAtEnd(100)


 list.addAtMid(70)
 list.addAtMid(80)
 list.addAtMid(90)
 list.addAtMid(100)


list.printList()

list.deleteAll(100)

list.printList()

console.log(list.size())

list.deleteByIndex(3)

list.printList()

list.deleteMiddle()

list.printList()


list.clearList();
list.printList()
