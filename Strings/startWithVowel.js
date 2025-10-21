function startVowel(str){
    let arr = str.split(" ");
   
    let vowels = new Set(['a','e','i','o','u','A','E','I','O','U'])
    let res = [];
     for(let word of arr){
         
        if(vowels.has(word[0])){
          
            res.push(word)
        }
     }
     return res
}


let result = startVowel("I am living in Mumbai")
console.log(result)