let arr = [6,2,8,1,9,4,3,5,7];

let n= arr.length;


for(let i=0;i<n-1;i++){
    let min =i;
    for(let j=i+1;j<n;j++){
        if(arr[j]<arr[min]){
            min =j;
        }
    }
    if(min!==i){
        let temp = arr[i];
        arr[i] = arr[min];
        arr[min] = temp;
    }
}

console.log(arr)