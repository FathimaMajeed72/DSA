let arr = [1,3,5,7,8];
let arr2 = [2,6,9,10];

let i=0;
let j=0;

let res =[];

while(i<arr.length&&j<arr2.length){
    if(arr[i]<arr2[j]){
        res.push(arr[i]);
        i++;
    }else{
        res.push(arr2[j]);
        j++;
    }
}

while(i<arr.length){
    res.push(arr[i])
    i++;
}

while(j<arr2.length){
    res.push(arr2[j])
    j++;
}

console.log(res)