function countZero(num){
    if(num===0) return 0;

    let isZero = num%10===0?1:0;

    return countZero(Math.floor(num/10))+isZero
}


let num = 10000673400;
console.log(countZero(num))