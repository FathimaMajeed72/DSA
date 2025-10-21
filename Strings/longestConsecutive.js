function longestConsecutive(str){
    let currentCons = str[0];
    let currentlength = 1;

    let maxCons = str[0];
    let maxlength = 1;

    for(let i=1; i<str.length; i++){
        if(str[i]===currentCons){
            currentlength++;
            if (currentlength > maxlength) {
                maxCount = currentCount;
                maxChar = currentChar;
            }
        }else{
            currentCons = str[i];
            currentlength=1;
        }
    }
    
}