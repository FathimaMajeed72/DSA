class Node{
    constructor(value){
        this.data=value;
        this.next=null;
    } 
}


class LinkedList{
    constructor(){
        this.head = null;
    }

    insertBeginning(value){
        let newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode
    }

    reorderList(){
        let slow = this.head;
        let fast = this.head;

        while(fast && fast.next){
            slow = slow.next;
            fast = fast.next.next;
        }

        let secHead = slow.next;
        slow.next = null

        let prev = null;

        while(secHead){
            const nextNode = secHead.next;
            secHead.next = prev;
            prev = secHead;
            secHead = nextNode;
        }

        let h2 = prev;
        let h1 = this.head;
       
        
        while(h2){
            let temp = h1.next;
            h1.next = h2;
            h1 = h2
            h2 = temp
           
        }

    }


    printList(){
        let current = this.head;

        let res =""

        while(current){
            res+=current.data+" -> ";
            current = current.next;
        }
        res+="null"

        console.log(res)
    }
}


const list = new LinkedList();

list.insertBeginning(5);
list.insertBeginning(4);
list.insertBeginning(3);
list.insertBeginning(2);
list.insertBeginning(1);




list.printList()


list.reorderList()

list.printList()