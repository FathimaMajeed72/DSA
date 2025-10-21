function largestSubstringWithoutVowels(str){
    let vowels = new Set(['a','e','i','o','u','A','E','I','O','U']);
    let maxSubstring="";
    let currentSubstring="";

    for(let ch of str){
        if(!vowels.has(ch)){
            currentSubstring+=ch;
            if(currentSubstring.length>maxSubstring.length){
                maxSubstring=currentSubstring;
            }
        }else{
            currentSubstring="";
        }
    }
    return maxSubstring;
}

console.log(largestSubstringWithoutVowels("hellothere"));

console.log(largestSubstringWithoutVowels("beautiful"));
