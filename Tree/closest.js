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
// function closestValue(root,target,closest=Infinity){
//     if(root===null) return closest;

//     if(Math.abs(target-root.data)<Math.abs(target-closest)){
//         closest = root.data;
//     }

//     if(target<root.data){
//         return closestValue(root.left,target,closest)
//     }else if(target>root.data){
//         return closestValue(root.right,target,closest)
//     }else{
//         return root.data;
//     }
// }



//iterative approach
function closestValue(root,target){
    let closest = root.data;
    let current = root;

    while(current!==null){
        if(Math.abs(target-current.data)<Math.abs(target-closest)){
            closest = current.data;
        }

        if(target<current.data){
            current=current.left
        }else if(target>current.data){
            current = current.right
        }else{
            return current.data
        }
    }

    return closest;
}



const bst = new BinarySearchTree();


bst.insert(10);
bst.insert(5);
bst.insert(15);


console.log("Inorder Traversal")
bst.inorder();


console.log(closestValue(bst.root,7))


