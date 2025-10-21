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


function levelOrder(root){
    if(!root) return [];

    let queue=[root];
    let result =[];

    while(queue.length>0){
        let levelSize=queue.length;
        let currentLevel=[];

        for(let i=0;i<levelSize;i++){
            let node = queue.shift();
            currentLevel.push(node.data);

            if(node.left) queue.push(node.left)
            if(node.right) queue.push(node.right)
        }

        result.push(currentLevel)
    }

    return result
}





const bst = new BinarySearchTree();


bst.insert(10);
bst.insert(5);
bst.insert(15);


console.log("Inorder Traversal")
bst.inorder();



console.log(levelOrder(bst.root))

