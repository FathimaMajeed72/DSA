class Node{
    constructor(val){
        this.data = val;
        this.left = null;
        this. right = null
    }
}

class BinarySearchTree{
    constructor(){
        this.root=null;
    }
    insert(value){
        const newNode = new Node(value);
        if(!this.root){
            this.root=newNode;
        }else{
            let current = this.root;
            while(current){
                if(value<current.data){
                    if(!current.left){
                        current.left= newNode;
                        return
                    }
                    current = current.left
                }else{
                    if(!current.right){
                        current.right=newNode;
                        return
                    }
                    current = current.right
                }
            }
        }
    }
    search(root,value){
        if(!root){
            return false
        }else{
            if(root.data===value){
                return true
            }else if(value<root.data){
                return this.search(root.left,value)
            }else{
                return this.search(root.right,value)
            }
        }
    }
    inorder(root=this.root){
        if(root!==null){
            this.inorder(root.left);
            console.log(root.data+" ");
            this.inorder(root.right);
        }
    }
    preorder(root=this.root){
        if(root!==null){
            console.log(root.data+" ");
            this.preorder(root.left);
            this.preorder(root.right);
        }
    }



    postorder(root=this.root){
        if(root!==null){
            this.postorder(root.left);
            this.postorder(root.right);
            console.log(root.data+" ");
        }
    }
}



const bst = new BinarySearchTree();


bst.insert(10);
bst.insert(5);
bst.insert(15);

console.log(bst.search(bst.root,5))
console.log(bst.search(bst.root,15))
console.log(bst.search(bst.root,20));

console.log("Inorder Traversal")
bst.inorder();

console.log("Preorder Traversal")
bst.preorder();

console.log("Postorder Traversal")
bst.postorder();