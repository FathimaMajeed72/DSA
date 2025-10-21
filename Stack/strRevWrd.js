let str ="This is a beautifull world"
let arr = str.split(" ");
let stack = [];

for(let wrd of arr){
    stack.push(wrd)
}
let res =""
while(stack.length>0){
    res+=stack.pop()+" "
}

console.log(res)