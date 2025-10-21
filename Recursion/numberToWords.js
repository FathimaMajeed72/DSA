function numberToWords(num){
    if(num===0) return "";
    let words = ["zero","one","two","three","four","five","six","seven","eight","nine"];
    let res = words[num%10];
    
    return numberToWords(Math.floor(num/10))+" "+res
}


console.log(numberToWords(492))