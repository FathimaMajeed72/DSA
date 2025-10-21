class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}
function inorder(root) {
    if (root === null) return;
    inorder(root.left);
    console.log(root.value);
    inorder(root.right);
}
function preorder(root) {
    if (root === null) return;
    console.log(root.value);
    preorder(root.left);
    preorder(root.right);
}
function postorder(root) {
    if (root === null) return;
    postorder(root.left);
    postorder(root.right);
    console.log(root.value);
}
let root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);
root.left.left = new Node(4);
root.left.right = new Node(5);
console.log("Inorder:");
inorder(root);
console.log("Preorder:");
preorder(root);
console.log("Postorder:");
postorder(root);
