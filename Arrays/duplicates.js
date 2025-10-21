let arr =[1,2,3,4,1,2,1,5,5];

let freq = {};
let duplicates = []

for(let num of arr){
    freq[num]=(freq[num]||0)+1;
}

for(let val in freq){
    if(freq[val]>1){
        duplicates.push(val)
    }
}

console.log(duplicates)