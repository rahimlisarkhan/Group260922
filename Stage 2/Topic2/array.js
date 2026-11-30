//ARRAY

var a1 = 5;
var a2 = 12;
var a3 = 14;

var result = a1 + a2 + a3;

var studentSalaries = [5, 12, 14];

var students = ['Marry', 'Metleb', 'John'];
var booleans = [true, true, false, false];
var mixList = [12, 14, 'Marry', true];

var nestedList = ['John', 2, [100, 101], 10, 11, 12];

// var element = nestedList[2][0];
// var element = nestedList[4];
var listCount = nestedList.length;

// console.log(listCount);

// var newList = [];

// STACK
// var a = 11;

// var b = a;

// a = 9;
// console.log(a); // 9
// console.log(b); // 11

//HEAP
var a = [1, 2, 3];

var b = a;

a[0] = 1000;

console.log('a:', a); //[1000, 2, 3]
console.log('b:', b); // [1, 2, 3]
