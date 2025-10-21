function reverseWord(word){
    if(word.length===0) return ""
    return reverseWord(word.slice(1))+word[0]
}
function reverse(str){
    if(str.length===0) return "";
    let words = str.split(" ");
    let result = []
    for(let word of words){
        result.push(reverseWord(word));
    }
    str = result.join(" ");
    return str;
}

console.log(reverse("Hello world"))