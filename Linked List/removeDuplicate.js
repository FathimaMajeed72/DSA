class Node{
    constructor(value){
        this.data = value;
        this.next = null;
    }
}
class LinkedList{
    constructor(){
        this.head = null;
    }
    
    insertAtHead(value){
        let newNode = new Node(value);
        newNode.next =this.head;
        this.head = newNode;
    }
    
    insertAtEnd(value){
        let newNode = new Node(value);
        let current = this.head;
        if(this.head ===null){
            this.head = newNode
        }else{
             while(current.next){
                current=current.next;
            }
            current.next = newNode
        }
       
        
    }
    
    removeDuplicate(){
        let freq = {};
        let current = this.head;
        
        while(current){
            freq[current.data] = (freq[current.data]||0)+1;
            current=current.next
        }

        let dummy = new Node(0);
        dummy.next = this.head;
        let prev = dummy
        current = this.head
        
        while(current){
            if(freq[current.data]!==1){
                prev.next = current.next
                current = current.next;
            }else{
                prev=current;
                current = current.next;
            }
        }
        this.head = dummy.next
    }

    
    printList(){
        let current = this.head;
        let res = ""
        while(current){
            res+=current.data+" -> "
            current=current.next
        }
        res+="null"
        console.log(res)
    }
}



let list = new LinkedList();

list.insertAtHead(45);
list.insertAtHead(50);

list.insertAtHead(30);
list.insertAtHead(70);

list.insertAtEnd(35);
list.insertAtEnd(75);

list.insertAtEnd(30);
list.insertAtEnd(70);

list.printList()

list.removeDuplicate()

list.printList()
