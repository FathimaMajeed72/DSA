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


// //recursive approach

// function isIdentical(t1,t2){
//     if(!t1&&!t2) return true;
//     if(!t1||!t2) return false;
//     return (t1.data===t2.data)&&isIdentical(t1.left,t2.left)&&isIdentical(t1.right,t2.right)
// }



//iterative approach

function isIdentical(t1,t2){
    let queue=[[t1,t2]];

    while(queue.length!==0){
        let [node1,node2]=queue.shift();

        if(!node1 && !node2) continue;
        if(!node1 || !node2) return false;
        if(node1.data!==node2.data) return false

        queue.push([node1.left,node2.left]);
        queue.push([node1.right,node2.right]);
    }

    return true;
}



const bst1 = new BinarySearchTree();


bst1.insert(10);
bst1.insert(5);
bst1.insert(15);


console.log("Inorder Traversal")
bst1.inorder();



const bst2 = new BinarySearchTree();


bst2.insert(10);
bst2.insert(15);
bst2.insert(5);



console.log("Inorder Traversal")
bst2.inorder();


console.log(isIdentical(bst1.root,bst2.root));


