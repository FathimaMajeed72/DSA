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

    reverseList(){
        let prev = null;

        while(this.head){
            let nextNode = this.head.next;
            this.head.next = prev;
            prev = this.head;
            this.head = nextNode
        }

        this.head = prev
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
list.insertAtEnd(50);
list.insertAtEnd(40);

list.printList();


list.reverseList();


list.printList();