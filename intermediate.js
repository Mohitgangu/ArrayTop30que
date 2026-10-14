// Find duplicate elements

// [1,2,3,2,4,1]
// // [1,2]



// Find unique elements

// [1,2,2,3,4,4]
// // [1,3]



// Find missing number

// [1,2,3,5,6]
// // 4



// Merge two arrays

// [1,2,3] + [4,5,6]
// // [1,2,3,4,5,6]




// Find common elements of two arrays

// [1,2,3,4]
// [3,4,5,6]

// // [3,4]




// Check whether two arrays are equal






// Sort an array without using sort()




// Left rotate array by 1

// [1,2,3,4,5]
// // [2,3,4,5,1]




// Right rotate array by 1

// [1,2,3,4,5]
// // [5,1,2,3,4]

function reverse(arr,start,end){
    while(start < end){
        let temp=arr[start]
        arr[start]=arr[end]
        arr[end]=temp

        start++
        end--
    }
}

let arr=[1,2,3,4,5]
let k=1
let n=k%arr.length

reverse(arr,0,arr.length-1)
reverse(arr,0,n-1)
reverse(arr,k,arr.length-1)

console.log(arr)






// Rotate array by K positions

// [1,2,3,4,5]
// k = 2
// function reverse(arr,start,end){
    
//     while(start < end){
//         let temp=arr[start]
//         arr[start]=arr[end]
//         arr[end]=temp

//          start++

//          end--
//     }
   
// }

// let arr=[1,2,3,4,5]
// let k=2
// let n=k%arr.length

// reverse(arr,0,n-1)
// reverse(arr,k,arr.length-1)
// reverse(arr,0,arr.length-1)

// console.log(arr)

// // // [3,4,5,1,2]