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

    reverseList(head=this.head){
        let prev = null;

        while(head){
            let nextNode = head.next;
            head.next = prev;
            prev = head;
            head = nextNode
        }

        return prev
    }


    isPalindrome(){

        if (!this.head || !this.head.next) return true;

        let slow = this.head;
        let fast = this.head;

        while(fast && fast.next){
            fast = fast.next.next;
            slow = slow.next
        }

        let secondHead = this.reverseList(slow);
        
        let first = this.head;
        let second = secondHead;

        while(second){
            if(first.value!==second.value){
                return false;
            }
            first = first.next;
            second = second.next;
        }

        return true;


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
list.insertAtEnd(20);
list.insertAtEnd(10);

list.printList();


console.log(list.isPalindrome())