class Node{
    constructor(value){
        this.value = value;
        this.next = null
    }
}


class SinglyLinkedList{
    constructor(){
        this.head=null;
        this.length=0;
    }


    init(){
        this.head=null;
        this.length=0;
    }

    get(index){
        if(index<0||index>this.length) return null;

        let current = this.head;
        let i=0;
        while(i<index){
            current = current.next;
            i++;
        }
        return current.value
    }

    set(index,value){
        if(index<0||index>this.length) return false;

        let current = this.head;
        let i=0;
        while(i<index){
            current=current.next;
            i++;
        }
        current.value=value;
        return true;
    }

    insert(index,value){
        if(index<0||index>this.length) return false;

        let newNode = new Node(value);
        
        if (index === 0) {
            newNode.next = this.head;
            this.head = newNode;
        } else {
        let prev = this.head;
        for (let i = 0; i < index - 1; i++) {
            prev = prev.next;
        }
        newNode.next = prev.next;
        prev.next = newNode;
        }

        this.length++;
        return true;
    }

    delete(index) {
        if (index < 0 || index >= this.length) return false;

        if (index === 0) {
        this.head = this.head.next;
        } else {
        let prev = this.head;
        for (let i = 0; i < index - 1; i++) {
            prev = prev.next;
        }
        prev.next = prev.next.next;
        }

        this.length--;
        return true;
    }
   

    print() {
    let current = this.head;
    let result = '';
    while (current) {
      result += current.value + ' -> ';
      current = current.next;
    }
    result += 'null';
    console.log(result);
  }
    
}

const list = new SinglyLinkedList();

list.insert(0, 10);
list.insert(1, 20); 
list.insert(1, 15);
list.print();   

console.log(list.get(1));
list.set(1, 99);          
list.print();          


list.delete(0); 
list.print();           

list.init();              
list.print();
