function reverse(num,rev=0){

    if(num===0) return rev;

    return reverse(Math.floor(num/10),(rev*10)+(num%10))
}





let num = 123;


console.log(reverse(num))