function binarySearch(arr,target,low=0,high=arr.length-1){
    if(low>high) return "Not found";

    mid= Math.floor((low+high)/2);

    if(arr[mid]===target) return mid

    if(arr[mid]<target){
        return binarySearch(arr,target,mid+1,high)
    }else{
        return binarySearch(arr,target,low,mid-1)
    }
}


let arr = [1,2,3,4,5,6,7];

console.log(binarySearch(arr,8))