class Node{
    constructor(value){
        this.data=value;
        this.left=null;
        this.right=null
    }
} 

class BinarySearchTree{
    constructor(){
        this.root=null
    }
    isEmpty(){
        return this.root===null
    }

    insert(value){
        let newNode = new Node(value);
        if(this.isEmpty()){
            this.root=newNode;
        }else{
            this.insertNode(this.root,newNode)
        }
    }

    insertNode(root,newNode){

        if(newNode.data<root.data){
            if(!root.left){
                root.left = newNode
            }else{
                this.insertNode(root.left,newNode)
            }
        }else{
            if(!root.right){
                root.right=newNode
            }else{
                this.insertNode(root.right,newNode)
            }
        }
        
    }

    search(root,val){
        if(!root){
            return false;
        }else{
            if(root.data===val){
                return true
            }else if(val<root.data){
                return this.search(root.left,val)
            }else{
                return this.search(root.right,val)
            }
        }
    } 


    isvalid(root=this.root,min=-Infinity,max=Infinity){
        if(root===null) return true;
        if(root.data<=min||root.data>=max) return false;

        return(
            this.isvalid(root.left,min,root.data)&&
            this.isvalid(root.right,root.data,max)
        )
    }

    inorder(root)
    {
        
        if (root !== null) {
            this.inorder(root.left);
            console.log(root.data+" " );
            this.inorder(root.right);
        }
    }

    
}


const bst = new BinarySearchTree();

console.log("Is the tree empty? ",bst.isEmpty())


bst.insert(10);
bst.insert(5);
bst.insert(15);



console.log(bst.search(bst.root,10))
console.log(bst.search(bst.root,5))
console.log(bst.search(bst.root,15))
console.log(bst.search(bst.root,20))





bst.inorder(bst.root)



console.log("Is the tree valid? ",bst.isvalid())
