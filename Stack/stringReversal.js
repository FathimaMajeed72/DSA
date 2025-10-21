let str ="This is a beautifull world"
let stack =[];


for(let i=0;i<str.length;i++){
    stack.push(str[i])
}

let res ="";

while(stack.length>0){
    res+=stack.pop();
}

console.log(res)