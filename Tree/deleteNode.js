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
    search(root= this.root,value){
        if(!root){
            return false
        }else{
            if(root.data===value){
                return true
            }else if(root.data>value){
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
    
}



function deleteNode(root=this.root,value){
    if(!root) return null;
    if(value<root.data){
        root.left=deleteNode(root.left,value)
    }else if(value>root.data){
        root.right= deleteNode(root.right,value)
    }else{
        if(!root.right&&!root.left){
            return null
        }
        if(!root.left){
            return root.right;
        }
        if(!root.right){
            return root.left;
        }
        let successor = findMin(root.right);
        root.data = successor.data;
        root.right=deleteNode(root.right,successor.data)
    }
    return root
}
function findMin(node){   
    while(node.left){
         node=node.left;
    }
    return node
}
const bst = new BinarySearchTree();
bst.insert(10);
bst.insert(5);
bst.insert(15);
console.log("Inorder Traversal")
bst.inorder();
deleteNode(bst.root,10);
console.log("After Deletion")
bst.inorder();
