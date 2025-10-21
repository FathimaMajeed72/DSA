// function removeL(str){
//     if(str.length===0) return "";

//     first = str[0]==='l'|str[0]==='L'?"":str[0];
//     return first+removeL(str.slice(1))
// }


// console.log(removeL("Hello World"))




function removeChar(str,ch){
    if(str.length===0) return "";
    
    return str[0]===ch||str[0]===ch.toUpperCase()||str[0]===ch.toLowerCase()?""+removeChar(str.slice(1),ch):str[0]+removeChar(str.slice(1),ch)
}



console.log(removeChar("Hello high world","H"))

console.log(removeChar("Brototype","t"))