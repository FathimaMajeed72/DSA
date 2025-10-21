class HashTable{
    constructor(size){
        this.table = new Array(size).fill(null)
        this.size =0;
    }
    _hash(key){
        return key%this.table.length;
    }
    set(key,value){
        let index = this._hash(key);
        if(this.table[index]){
            for(let i=0;i<this.table[index].length;i++){
                if(this.table[index][i][0]===key){
                    this.table[index][i][1]=value;
                    return
                }
            }
            this.table[index].push([key,value])
        }else{
            this.table[index]=[];
            this.table[index].push([key,value]);
        }
    }
    get(key){
        let index = this._hash(key);
        if(this.table[index]){
            for(let i=0;i<this.table.length;i++){
                if(this.table[index][i]){
                    if(this.table[index][i][0]===key)
                    return this.table[index][i][1]
                }
                
            }
            return "No Values corressponding to key Found in the index"
        }else{
            return "No Values in the index Found"
        }
    }
    delete(key){
        let index=this._hash(key);
        if(this.table[index]){
            for(let i=0;i<this.table[index].length;i++){
                if(this.table[index][i][0]===key){
                    this.table[index].splice(i,1)
                }
            }
        }
    }
}



const hashTable = new HashTable(10);

hashTable.set(35,"Mango");
hashTable.set(78,"Banana");
hashTable.set(39,"Kiwi");
hashTable.set(23,"Apple");
hashTable.set(45,"Grapes");


console.log(hashTable.table)


console.log(hashTable.get(39));


hashTable.delete(45)

console.log(hashTable.table)
