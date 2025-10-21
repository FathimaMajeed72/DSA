function nonRepeatingCharacter(str){

    let freq={};
    let last='';

    for(let ch of str){
        freq[ch]=(freq[ch]||0)+1;
    }
    
    for(let ch of str){
        if(freq[ch]===1){
            return ch
        }
    }
    return null;
}

console.log(nonRepeatingCharacter("How are you"))