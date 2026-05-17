// const greet=function(){
//     console.log("Hello");
// }

// greet();



// const add= function(a,b){
//     return a+b;
// }

// console.log(add(5,"HI"));  // this is an anonymous function coz function doesnt have a name , add is just a reference



// setTimeout(function(){ console.log("This runs after 2 seconds")}, 2000);



// const numbers = [1, 2, 3, 4];
// const doubled = numbers.map(function(num){
//     return 2*num
// });
// console.log(doubled); // [2, 4, 6, 8] // map applies the function to each element in the array , hence 2*num doubles it





// [10, 20, 30].forEach(nums=>{console.log(nums)});



// let createCounter=function(){
//     let count=0;
//     return function(){
//         count++;
//         return count;
//     }
// }

// let func=createCounter();
// let res=func();
// console.log(res);
// res=func();
// console.log(res);   // this is a closure where inner function remmeber and has acces to the var count




// let mult=function(n){
//     return function(a){
//         return a*n;
//     }
// }

// let double=mult(2);
// console.log(double(5));

// let triple=mult(3);
// console.log(triple(3));


// let bank=function(){
//     let balance=0;
//     return{
//         deposit:function(amount){
//             balance+=amount;
//         }
//         ,
//         withdraw:function(amount){
//             balance-=amount;
//         }
//         ,
//         getBalance:function(){
//             return balance;
//         }
//     }
// }

// let myAccount=bank();
// myAccount.deposit(100);
// myAccount.withdraw(50);
// let res=myAccount.getBalance();
// console.log(res);



// const tree={
//     height:64,
//     name:"abc",
//     cut:function(){
//         this.height/=2;
//     }
// }

// tree.roll=42;
// console.log(tree.roll) //42
// // here tree is constant so we cannot assign tree to something else but we surely can modify interiro of tree





