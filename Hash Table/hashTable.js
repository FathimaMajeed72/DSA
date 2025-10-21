class HashTable{
    constructor(size){
        this.table=new Array(size).fill(null);
        this.size=0
    }
    _hash(key){
        return key%10;
    }
    insert(key,value){
        let index = this._hash(key);
        this.table[index]=value;
        this.size++;
    }

    search(key){
            let index = this._hash(key);
            if(this.table[index]!== null){
                console.log(`the value is found at index ${index} is ${this.table[index]}`)
                return
            }
        
        console.log(` not found in the hash Table`)
    }

    delete(key){
        let index = this._hash(key);
        this.table[index]=null
    }
}

const hashTable = new HashTable(10);

hashTable.insert(10,"Alice");
hashTable.insert(45,"Bob");
hashTable.insert(89,"Honey");
hashTable.insert(23,"mary");

console.log(hashTable.table);

hashTable.search(89)
hashTable.search(100)
hashTable.search(54)

hashTable.delete(23);

console.log(hashTable.table);

