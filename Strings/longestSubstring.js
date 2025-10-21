//longest substring with no duplicates


// let str = "abcdefghaijklmnofpqrstuvwxyz"
// let str = "abcdefghaijklmnopqrstuvfwxyz"
// let str = "abcdaefghijklmnopqrstuvfwxyz"
let str = "abcdeafghijklmnofpqrstuvwxyz"


let map = new Map();

let longest ="";
let longestLength=0;
start = 0

for(let i = 0 ; i<str.length ; i++){
    let end = i;
    if(map.has(str[i])&&i>=start){
        start=i+1;
    }
        map.set(str[i],i);
        length = i-start+1
        if(length>=longestLength){
            longest = str.slice(start,end+1)
            longestLength=length;
        }
}

console.log("Longest Substring:",longest);
console.log("length of longest Substring:",longestLength);