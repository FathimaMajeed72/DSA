let arr = [4,5,6,7,8,9,10];

let first = -Infinity ;
let second = -Infinity ;
let third = -Infinity ;


for(let num of arr){
    if(num===first||num===second||num===third) continue;
    if(num>first){
        third = second;
        second = first;
        first = num;
    }else if(num>second){
        third = second;
        second = num
    }else if(num>third){
        third = num;
    }
}


let res = (third===-Infinity)?null:third;


console.log(res)