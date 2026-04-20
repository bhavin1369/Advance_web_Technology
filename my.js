//     console.log("Hi From Console");
//     function printLine(){
//         console.log("---------------------------------");
//     }
//     function doublefun(x){
//         console.log(x*2);
//     }
//     function Square(x){
//         return x*x;
//     }
//     let x=4;
//     printLine();
//     doublefun(5);
//     sq=Square(x);
//     console.log("Square is: "+sq);
//     console.log(`Square of ${x}:${sq}`);

// // arrow function
//     const myfun=()=>x%2===0 ? 'True' : 'False';
//     if (myfun('10')){
//         console.log("Even Number");
//     } else {
//         console.log("Odd Number");
//     }
// const evenum=(x)=>x%2===0;
// var arr=[4,8,6,9,7,10];
// var everr=arr.filter(evenum);
// console.log(arr,everr);
// // crate fun which will return double of value of element if there is even or else three times for odd
// const myfun2=(x)=>x%2===0 ? x*2 : x*3;
// var newarr=arr.map(myfun2);
// console.log(newarr);

let age=130;
let  greace=120;
console.log(age+greace);

if(age<18){
    console.log("Minor");
}
else{
    console.log("Major");
}