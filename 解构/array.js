// let [foo, [[bar], baz]] = [1, [[2], 3]];
// foo // 1
// bar // 2
// baz // 3

// let [ , , third] = ["foo", "bar", "baz"];
// third // "baz"

// let [x, , y] = [1, 2, 3];
// x // 1
// y // 3

// let [head, ...tail] = [1, 2, 3, 4];
// head // 1
// tail // [2, 3, 4]

// let [x, y, ...z] = ['a'];
// x // "a"
// y // undefined
// z // []

// let [foo] = [];
// let [bar, foo] = [1];
//以上两种情况都属于解构不成功，foo的值都会等于undefined。


// let [x, y] = [1, 2, 3];
// x // 1
// y // 2
// let [a, [b], d] = [1, [2, 3], 4];
// a // 1
// b // 2
// d // 4
//不完全解构是可以被接受的

function* fibs() {
    let a = 0;
    let b = 1;
    while (true) {
      yield a;
      [a, b] = [b, a + b];
    }
  }
  let [first, second, third, fourth, fifth, sixth] = fibs();
  sixth // 5

  //只要某种数据结构具有 Iterator 接口