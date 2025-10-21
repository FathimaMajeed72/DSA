function countDigits(num){
    if(num===0) return 0;
    return 1+countDigits(Math.floor(num/10))
}


let num = 479043246548;

console.log(countDigits(num))