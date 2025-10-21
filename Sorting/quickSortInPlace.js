let arr = [6,2,8,1,9,4,3,5,7];
let n= arr.length;

console.log(quickSort(arr,0,n-1))

function quickSort(arr,start,end){
    if(start<end){
        let pivot = partition(arr,start,end);
        quickSort(arr,start,pivot-1);
        quickSort(arr,pivot+1,end);
    }

    return arr;
}
function partition(arr,lb,ub){

    let pivot = arr[lb];
    let start=lb;
    let end = ub;

    while(start<end){
        while(arr[start]<=pivot){
            start++
        }
        while(arr[end]>pivot){
            end--;
        }
        if(start<end){
            [arr[start],arr[end]]= [arr[end],arr[start]]
        }
    }

    [arr[lb],arr[end]] = [arr[end],arr[lb]];

    return end;

}