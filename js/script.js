// SUM OF TWO NUMBERS
// function sum(N1,N2){
//     let sum=0;
//     sum=N1+N2;
//     return sum;
// }



// function evenOeOdd(number){
//     if(number%2==0){
//         console.log("number is even")
//     }else{
//         console.log("number is odd");
        
//     }
// }
// evenOeOdd(10)






// function reverseS(str){
//     let save=str.split('').reverse().join("");
//     console.log(save) 
// }
// reverseS("ahmed")




// function findLargestElement(arr){
//     let max=arr[0];
//     for(let i=0;i<arr.length;i++){
//         if(max<arr[i+1]){
            
//             max=arr[i+1];
//         }
//     }
//     console.log(`le max de cette array est ${max}`)
// }
// findLargestElement([6,0,5,6,5,2,1])





// function findMinMax(arr){
//     let max=arr[0];
//     let min =arr[0];
//     for(i=0;i<arr.length;i++){
//         if(arr[i+1]>max){
//             max=arr[i+1];
//         }else if(arr[i+1]<min){
//             min=arr[i+1];
//         }
//     }
//     console.log(`le minimum est ${min} et le maximum est ${max}`);
// }
// findMinMax([9,3,5,6,5,2,1])






// function leap_year(year){
//     result=false;
//     if(year%4==0 && (year%100!=0 || year!=0)){
//         result=true;
//     }
//     console.log(`this year is a leap year ${result}`);
// }
// leap_year(2020)




// function reverseWords(phrase){
//     let words=[];
//     let phrasee=phrase.split(" ")
//     for(i=0;i<phrasee.length;i++){
//         words.push(phrasee[i].split("").reverse().join(""))
       
//     }
//     let res=words.join(" ")
//     console.log(`${res}`)
// }
// reverseWords("javascript is funny")










// FISRT CHALLENGE IN THE INTERMIDIARE LEVEL##########################

// function factorielle(number){
//     let sum=1;
//     for(let i=1;i<=number;i++){
//         sum*=i;
//     }
//     console.log(sum)
// }








// function prime(number){
//     let checker=true;
//     for(let i=2;i<number;i++){
//         if(number%i==0){
//             checker=false;
//             break;
//         }else{
//             checker=true;
//         }
//     }
//     console.log(`${number}is prime ${checker}`);
    
// }
// prime(7)






// function order(arr){
//     let res=arr.sort()
//     console.log(res);
// }
// order([0,5,2,1,7])


// function distinct(arr){
//     let res=[];
//     for(let i=0;i<arr.length;i++){
//         if(!res.includes(arr[i])){
//             res.push(arr[i])
//         }
//     }
//     console.log(res);
// }
// distinct([0,2,2,3,1,1,4]);



// level advanced###########################

// function sum(arr){
//     let res=0;
//     arr.forEach(number => {
//         res+=number;
//     });
//     console.log(`${res}`)
// }
// sum([1,2,3,4,5]);




// function removeDuplicateInArr(arr){
//     let res=[];
//     arr.forEach(number=>{
//         if(!res.includes(number)){
//             res.push(number);
//         }
//     })
//     console.log(`${res}`)
// }
// removeDuplicateInArr([1, 2, 2, 3, 4, 4, 5])


// function findMax(arr){
//     let max=arr[0];
//     for(let i=0;i<arr.length;i++){
//         if(max<arr[i+1]){
            
//             max=arr[i+1];
//         }
//     }
//     console.log(`le max de cette array est ${max}`)
// }
// findMax([6,0,5,6,5,2,1])


// function sortArr(arr){
    
//     let res=arr.sort()
//     console.log(`${res}`)
// }
// sortArr(["banana","apple","windows","scree"])


// function sortArr(arr){
//     for(let i=0;i<arr.length-1;i++){
//         for(let j=1;j<=arr.length;j++){
//             if(arr[i]>arr[j]){
//                 let temp=arr[i];
//                 arr[i]=arr[j];
//                 arr[j]=temp;
//             }
//         }
//     }
//     console.log(`${arr}`)
// }
// sortArr(["banana","apple","windows","scree"])





// function findIndex(arr, element) {
//     console.log(`${arr}.indexOf(.${element})`) 

// }
// findIndex([1,2,3,4,5], 3)



// function findIndex(arr, element) {
//     let index=0;
//     for(let i=0;i<=arr.length;i++){
//         if(arr[i]==element){
//             index=i;
//             break;
//         }
//     }
//     console.log(`the index of the element is ${index}`);
// }
// findIndex([1,2,3,4,5], 5)













