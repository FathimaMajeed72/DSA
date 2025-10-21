// function anagram(str1,str2){
//     let count={};
//     for(let ch of str1){
//         if(ch!==" "){
//              count[ch]=(count[ch]||0)+1
//         }
//     }
//     for(let ch of str2){
//         if(ch!==" "){
//             if(!count[ch]) return false;
//             count[ch]--;
//         }
//     }

//     return true;
// }
function anagram(s,t){
    let map ={};


    if(s.length!==t.length) return false

    for(let i=0; i<s.length;i++){
        let letter = s[i]
        if(!map[letter]){
            map[letter]=1
        }else{
            map[letter]++;
        }
    }
    for(let i=0; i<t.length;i++){
        let letter = t[i]
        if(!map[letter]){
            return false
        }else{
            map[letter]--;
        }
    }
    return true;
}



console.log(anagram("silent","listen"));
console.log(anagram("hello","listen"));