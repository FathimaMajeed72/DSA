////Reverse using recursion
 
function reverse(str){
    if(str.length===0) return str;
    return reverse(str.slice(1))+str[0];
}


// function reverse(str){
//     let result = "";

//     for(let i=str.length-1;i>=0;i--){
//         result+=str[i]
//     }
//     return result;
// }

console.log(reverse("How are you"));
 