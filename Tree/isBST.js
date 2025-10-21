class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}


function isBST(node, min = -Infinity, max = Infinity) {
    if (node === null) return true;

    if (node.value <= min || node.value >= max) return false;

    return isBST(node.left, min, node.value) &&
           isBST(node.right, node.value, max);
}


let tree1 = new Node(10);
tree1.left = new Node(5);
tree1.right = new Node(15);

console.log("Is Tree1 BST?", isBST(tree1)); 

let tree2 = new Node(10);
tree2.left = new Node(15); 
tree2.right = new Node(5);

console.log("Is Tree2 BST?", isBST(tree2));
