let str = "aaaabaaaaabaa"
let count = 0;
let long = 0;
let longest = ""

for(let start=0;start<str.length;start++){
    for(let end=start+1;end<=str.length;end++){
        let substring = str.slice(start,end)
        if(isPalindrome(substring)){
            count++;
            if(substring.length>long){
                long=substring.length;
                longest=substring
            }
        }
    }
}




function isPalindrome(str){
    left=0;
    right=str.length-1;
    while(left<right){
        if(str[left]!==str[right]) return false;
        left++;
        right--
    }
    return true;
}


console.log("Number of Palindromes=",count);
console.log("Longest of Palindromes=",longest);