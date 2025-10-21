let arr = [6,2,8,1,9,4,3,5,7];
let n= arr.length;
console.log(mergeSort(arr,0,n-1))

function mergeSort(arr,l,r){
    if(l<r){
        let mid = Math.floor((l+r)/2);
        mergeSort(arr,l,mid);
        mergeSort(arr,mid+1,r);
        merge(arr,l,mid,r);
    }
    return arr;
}
function merge(arr,start,mid,end){
    let start2= mid+1;
    if(arr[mid]<=arr[start2]){
        return
    }
    while(start<=mid&&start2<=end){
        if(arr[start]<arr[start2]){
            start++;
        }else{
        let value = arr[start2];
        let index = start2;

        while(start<index){
            arr[index] =arr[index-1];
            index--;
        }
        arr[start]= value;

        start++;
        mid++;
        start2++;
    }
    }
}