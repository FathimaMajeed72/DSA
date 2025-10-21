class Node{
    constructor(val){
        this.data=val;
        this.left=null;
        this.right=null
    }
}


const firstNode = new Node(5);
const secondNode= new Node(3);
const thirdNode = new Node(4);
const fourthNode = new Node(2);

firstNode.left = secondNode;
firstNode.right=thirdNode;
secondNode.left=fourthNode




