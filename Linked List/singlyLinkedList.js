class Node{
    constructor(value){
        this.value=value;
        this.next=null
    }
}

class SinglyLinkedList{
    constructor(){
        this.head=null
    }

    insertAtEnd(data){
        const newNode = new Node(data)
        if(this.head===null){
            this.head = newNode;
            return;
        }

        let current = this.head;
        while(current.next){
            current=current.next;
        }

        current.next=newNode;

    }

    insertAtHead(data){
        const newNode = new Node(data)
        newNode.next = this.head;
        this.head = newNode
    }


    insertAfterValue(value,data){
        let newNode = new Node(data);
        
        let current = this.head
        
        while(current && current.value!==value){
            current = current.next;
        }

        if(!current){
            console.log("Value not found",value);
            return;
        }
        
        newNode.next = current.next;
        current.next = newNode;
    }
    
    insertBeforeValue(value,data){
        let newNode = new Node(data);
        
        if(this.head.value===value){
            newNode.next =this.head
            this.head = newNode
        }else{
            let current = this.head
        
            while(current.next && current.next.value!==value){
                current = current.next
            }

            if(!current.next){
                console.log("Value not found",value);
                return;
            }
            
            newNode.next = current.next;
            current.next = newNode
        
            
        }
        
    }


    deleteByValue(data){
        if(this.head===null) return;

        if(this.head.value===data){
            this.head = this.head.next;
            return;
        }
        let current = this.head;
        while(current.next && current.next.value!==data){
            current = current.next;
        }
        if(current.next){
            current.next=current.next.next
        }
        
    }

   


    search(data){
        let current = this.head;
        while(current){
            if(current.value===data){
                return true;
            }
            current = current.next;
        }
        return false;
    }

    printList(){
        let current = this.head;
        let result = "";
        while(current){
            result += current.value+"->";
            current=current.next
        }
        result+=null;
        console.log(result)
    }
}



const list = new SinglyLinkedList();

list.insertAtEnd(10);
list.insertAtEnd(20);
list.insertAtEnd(30);
list.printList();

list.insertAtHead(50);
list.insertAtHead(40);
list.printList();

list.deleteByValue(50);
list.printList();

list.insertAfterValue(20,25);
list.insertAfterValue(50,35);
list.insertBeforeValue(40,3)
list.insertBeforeValue(60,39)

list.printList();

console.log(list.search(20));
console.log(list.search(100));


list.reverseList();

list.printList();