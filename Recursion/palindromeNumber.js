function isPalindrome(str,left=0,right=str.length-1){
    if(str[left]!==str[right]) return false;
    if(left>right) return true;
    return isPalindrome(str,left+1,right-1)
}

let num = "2321"

console.log(isPalindrome(String(num)))