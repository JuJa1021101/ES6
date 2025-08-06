const PI = 3.1415;
PI // 3.1415
// PI = 3;
// TypeError: Assignment to constant variable.

// if (true) {
//     console.log(MAX); // ReferenceError
//     const MAX = 5;
//   }

var message = "Hello!";
let age = 25;
// 以下两行都会报错
// const message = "Goodbye!";
// const age = 30;
//const声明的常量，也与let一样不可重复声明。

// const foo = {};
// // 为 foo 添加一个属性，可以成功
// foo.prop = 123;
// foo.prop // 123
// // 将 foo 指向另一个对象，就会报错
// foo = {}; // TypeError: "foo" is read-only

// const a = [];
// a.push('Hello'); // 可执行
// a.length = 0;    // 可执行
// a = ['Dave'];    // 报错

var constantize = (obj) => {
    Object.freeze(obj);
    Object.keys(obj).forEach( (key, i) => {
      if ( typeof obj[key] === 'object' ) {
        constantize( obj[key] );
      }
    });
  };