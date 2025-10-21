let arr = [6,2,8,1,9,4,3,5,7];
let n= arr.length;


for(let i=1;i<n;i++){
    let temp = arr[i];
    j=i-1;
    while(j>=0&&arr[j]>temp){
        arr[j+1]=arr[j];
        j--
       
    }
    arr[j+1]=temp;
}
console.log(arr)
      