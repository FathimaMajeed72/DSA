class TrieNode{
    constructor(){
        this.children={};
        this.isEndOfWord=false;
    }
}

class Trie{
    constructor(){
        this.root= new TrieNode();
    }
    insert(word){
        let node = this.root;
        for(let ch of word){
            if(!node.children[ch]){
                node.children[ch]=new TrieNode();
            }
            node = node.children[ch]
        }
        node.isEndOfWord=true
    }
    search(word){
        let node = this.root;

        for(let ch of word){
            if(!node.children[ch]) return false;

            node = node.children[ch]
        }
        return node.isEndOfWord
    }
    startsWith(prefix){
        let node = this.root;
        for(let ch of prefix){
            if(!node.children[ch]) return false;
            node = node.children[ch];
        }
        return true
    }
    display(node=this.root,word=""){
        if(node.isEndOfWord){
            console.log(word)
        }
        for(let ch in node.children){
            this.display(node.children[ch],word+ch)
        }
    }
}


const trie = new Trie();

trie.insert("apple");
trie.insert("app");
trie.insert("banana")

console.log(trie.search("apple"))
console.log(trie.search("ap"))

console.log(trie.search("banana"))

console.log(trie.startsWith("ap"))


trie.display()