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
   
    inorder(root=this.root){
        if(root!==null){
            this.inorder(root.left);
            console.log(root.data+" ");
            this.inorder(root.right);
        }
    }
 
}



// //recursive
// function countSingleChild(root){
//     if(!root) return 0;
//     let count =0;

//     if((root.left&&!root.right)||(!root.left&&root.right)) count++;

//     return count + countSingleChild(root.left)+countSingleChild(root.right)
// }



//iterative
function countSingleChild(root){
    if(!root) return 0;

    let queue=[root];
    let count = 0 ;

    while(queue.length>0){
        let node = queue.shift();

        if((!node.left&&node.right)||(node.left&&!node.right)) count++;


        if(node.left) queue.push(node.left);
        if(node.right) queue.push(node.right)
    }

    return count;
}





const bst = new BinarySearchTree();

bst.insert(15);
bst.insert(10);
bst.insert(5);
bst.insert(2);
bst.insert(25);



console.log("Inorder Traversal")
bst.inorder();

console.log(countSingleChild(bst.root))



