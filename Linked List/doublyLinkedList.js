class Node{
    constructor(value){
        this.data=value;
        this.next=null;
        this.prev=null
    }
}

class DoublyLinkedList{
    constructor(){
        this.head=null;
        this.tail=null;
        this.length=0;
    }

    insertAtEnd(data){
        const newNode = new Node(data)
        if(!this.head){
            this.head = this.tail = newNode;
        }else {
            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode
        }
        this.length++;
    }

    insertAtHead(data){
        const newNode = new Node(data)
        if(!this.head){
            this.head = this.tail = newNode;
        }else {
            newNode.next=this.head;
            this.head.prev=newNode;
            this.head = newNode
        }
        this.length++;
    }   


    reverse(){
        if(this.head===null) return null

        let current = this.head;
        this.tail = this.head;
        let newHead = null

        while(current){
            let nextNode = current.next;
            current.next = current.prev;
            current.prev = nextNode;

            newHead = current;
            current = current.prev;
            
        }

        this.head = newHead
    }


    deleteBy(value){
        
        let current = this.head;
        while(current && current.data!==value){
            current = current.next
        }
        if(current){
            if(!current.prev){
                this.head = current.next;
                current.next.prev=null
            }else if(!current.next){
                this.tail = current.prev;
                current.prev.next=null
            }else{
                current.prev.next=current.next;
                current.next.prev=current.prev;
            }
        }
        this.length--
    }


    printForward(){
        let current = this.head;
        let result=""
        while(current){
            result += current.data + ' <-> ';
            current = current.next;
        }
        result += 'null';
        console.log('Forward:', result);
    }

    printBackward(){
        let current = this.tail;
        let result=""
        while(current){
            result += current.data + ' <-> ';
            current = current.prev;
        }
        result += 'null';
        console.log('Backward:', result);
    }

}


const dll = new DoublyLinkedList();

dll.insertAtEnd(10);
dll.insertAtEnd(20);
dll.insertAtHead(5);
dll.insertAtHead(45);
dll.insertAtHead(50);

dll.printForward();   


dll.deleteBy(5)

dll.printForward();   



dll.reverse();


dll.printForward();   




dll.printBackward(); 