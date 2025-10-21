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
}


function kthsmallest(root,k){
    let count = 0;
    let result = null
 
    function inOrder(node){
        if(!node||result!==null) return
        inOrder(node.left);
        count++;
        if(count===k){
            result = node.data;
            return;
        }
        inOrder(node.right);
    }

    inOrder(root);
    return result
}


function kthlargest(root,k){
    let  count=0;
    let result = null

    function reverseinorder(node){
        if(!node||result!==null) return;

        reverseinorder(node.right);
        count++;
        if(count===k){
            result = node.data;
            return;
        }
        reverseinorder(node.left)

    }
    reverseinorder(root)
    return result
}


const bst = new BinarySearchTree();


bst.insert(10);
bst.insert(5);
bst.insert(15);

console.log(bst.search(bst.root,5))
console.log(bst.search(bst.root,15))
console.log(bst.search(bst.root,20));

bst.inorder();



console.log("3rd smallest element is : ",kthsmallest(bst.root,3));



console.log("2rd largest element is : ",kthlargest(bst.root,2));



