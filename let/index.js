// console.log(a);
// var a = 1
// 声明提升 默认添加在window上
// console.log(a);
// let a = 1;

// if(1){
//     let b = 2
// }
// console.log(b);
//外部拿不到内部的 if里有一个内部作用域
// let a =  2
// if(1){
//     console.log(a);
//     let a = 1
// }
//暂时性死区

// const obj = {
//     a: 1
// }
// obj.a = 2

// console.log(obj)


// var a = []

// for(var i = 0;i < 10;i++){
//     a[i] = function(){
//         console.log(i);
//     };
// }

// a[6]()

//IIFE (Immediately Invoked Function Expression)
// var a = []
// for(var i =0;i < 10;i++){
//     (function(i){
//         a[i] = function(){
//             console.log(i);
            
//         }
//     })(i);
// }

// a[6]()

// let 闭包
// var a = []
// for(let i =0;i<10;i++){
//     a[i] = function(){
//         console.log(i);
//     }
// }
// a[6]();

//块级作用域
// var tmp = new Date()
// function f(){
//     console.log(tmp);
//     if(false){
//         var tmp = 'hello world'
//     }
//     //if里的tmp提升到了函数里，让全局作用域tmp失效
// }
// f()

// var a = 'hello'

// for (var i =0;i< a.length;i++){
//     console.log(a[i]); 
//     //本来i在这只是控制循环，但是循环结束它并没有消失，造成了邪路成为了全局变量
// }
// console.log(i);

// function f1() {
//     let n = 5;
//     if (true) {
//       let n = 10;
//     }
//     console.log(n); // 5
// }
// f1()//块级作用域


// 浏览器的 ES6 环境
// function f() { console.log('I am outside!'); }
// (function () {
//   var f = undefined;
//   if (false) {
//     function f() { console.log('I am inside!'); }
//   }
//   f();
// }());
// Uncaught TypeError: f is not a function

// 不报错
// 'use strict';
// if (true) {
//   function f() {}
// }
// // 报错
// 'use strict';
// if (true)
//   function f() {}

