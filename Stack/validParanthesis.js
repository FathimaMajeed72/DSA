let str = "(){[()]}";

let arr = str.split("")
let stack=[]
let top =-1

for(let i=0;i<arr.length;i++){
    if(arr[i]==='('||arr[i]==='{'||arr[i]==='['){
        stack.push(arr[i]);
        top++;
    }else{
        let topElement = stack.pop();
        if(arr[i]===")"&&topElement!=="(") return console.log("Invalid String")
        if(arr[i]==="}"&&topElement!=="{") return console.log("Invalid String")
        if(arr[i]==="]"&&topElement!=="[") return console.log("Invalid String")

    }
    

}

if(stack.length===0) return console.log("valid String")