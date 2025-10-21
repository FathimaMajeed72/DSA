class Node{
    constructor(value){
        this.data = value;
        this.next = null;
    }
}

class CircularLinkedList{
    constructor(){
        this.head = null
    }

    insertAtHead(value){
        const newNode = new Node(value);
        if(this.head===null){
            this.head = newNode;
            newNode.next = this.head;
        }

        let current = this.head;

        while(current.next!==this.head){
            current = current.next;
        }

        newNode.next = this.head;
        this.head = newNode;
        current.next = this.head;
    }

    insertAtEnd(value){
        const newNode = new Node(value);
        if(this.head===null){
            this.head = newNode;
            newNode.next=this.head
        }
        let current = this.head;

        while(current.next!==this.head){
            current=current.next
        }
        current.next=newNode;
        newNode.next=this.head
    }

    isCycle(){
        let slow = this.head;
        let fast = this.head;

        while(fast&&fast.next){
            fast = fast.next.next;
            slow = slow.next;
            if(fast===slow){
                return "Cycle present"
            }
        }
       return "no cycle"
    }


    printList(){
        if(this.head === null){
            console.log("List is empty")
        }
        let current = this.head;
        let res = "";

        do{
            res+=current.data+" -> "
            current = current.next
        } while(current!==this.head)
        res+= "(head)"
        console.log(res)
    }
}


const circularList = new CircularLinkedList();

circularList.insertAtHead(10);
circularList.insertAtHead(20);
circularList.insertAtHead(30);

circularList.insertAtEnd(50)
circularList.insertAtHead(70);

circularList.printList()

console.log(circularList.isCycle());