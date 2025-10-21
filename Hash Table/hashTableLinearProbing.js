class HashTable{
    constructor(size){
        this.table=new Array(size).fill(null);
        this.size=0;
    }
    _hash(key){
        return key%this.table.length;
    }
    set(key,value){
        let index = this._hash(key);

        let startIndex=index;
        while(this.table[index]!==null&&this.table[index][0]!==key){
         
                index= (index+1)%this.table.length;
            
            if(index===startIndex){
                console.log("Hash Table is full");
                return;
            }
        }
        this.table[index]=[key,value];
        this.size++;
    }

    get(key){
        let index = this._hash(key);

        let startIndex=index;

        while(this.table[index]!==null){
            if(this.table[index][0]===key){
                console.log(`Found ${this.table[index][1]} at index ${index}`)
                return this.table[index][1];
            }
            index = (index+1)%this.table.length

            if(index===startIndex) break;
        }
        
        console.log("key not found")
        return null
    }


     delete(key) {
        let index = this._hash(key);
        let startIndex = index;

        while (this.table[index] !== null) {
            if (this.table[index][0] === key) {
                console.log(`Deleting key ${key} at index ${index}`);
                this.table[index] = null;
                return;
            }
            index = (index + 1) % this.table.length;
            if (index === startIndex) break;
        }

        console.log("Key not found for deletion!");
    }
}



const hashTable = new HashTable(10);

hashTable.set(23,"Apple");
hashTable.set(45,"Banana");
hashTable.set(78,"Kiwi");
hashTable.set(56,"Orange");
hashTable.set(66,"Mango");


console.log(hashTable.table);



hashTable.get(45)
hashTable.get(55)

hashTable.delete(78)

console.log(hashTable.table);