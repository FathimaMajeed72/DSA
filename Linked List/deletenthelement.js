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

    deleteElement(n){
        let dummy = new Node(0);
        dummy.next = this.head;

        let left = dummy;
        let right = this.head;

        while(right && n>0){
            right = right.next;
            n--;
        }
        while(right){
            left = left.next;
            right = right.next
        }

        left.next = left.next.next;

        return dummy.next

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

list.deleteElement(4);

list.printList();