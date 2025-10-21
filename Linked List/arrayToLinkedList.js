class Node{
    constructor(value){
        this.data= value;
        this.next=null
    }
}


function arrayToLinkeList(arr){
    if(arr.length===0) return null;

    const head = new Node(arr[0])
    let current = head;

    for(let i=1;i<arr.length;i++){

        current.next = new Node(arr[i]);
        current= current.next;
    }

    return head;
}


let arr= [2,5,8,4]

let linkedList = arrayToLinkeList(arr);

let list = linkedList;
let res = "";
while(list){
    res+=list.data+"->";
    list = list.next
}

res+="null"

console.log(res)