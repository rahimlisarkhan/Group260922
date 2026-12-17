// var numbers = [1, 3, 4, 4, 5];

// function A(parametr) {
//   parametr();
// }

// function B() {
//   console.log('Salam men B()');
// }

// A(B);

// function departmen1(x, y) {
//   var sum = x + y;

//   return sum;
// }

// function departmen2(x, y) {
//   var diff = x - y;

//   return diff;
// }

// function dereceHesablayan(a, b, cl) {
//   var degree = 14.3;
//   var degree2 = 11.3;

//   var value1 = degree * a;
//   var value2 = degree2 * b;

//   var result = cl(value1, value2);

//   return result;
// }

// var netice1 = dereceHesablayan(14, 6, departmen1); //

// var netice2 = dereceHesablayan(10, 4, departmen2); //

// console.log(netice1);
// console.log(netice2);

// var netice1 = departmen1(12, 14);
// var netice2 = departmen2(12, 6);

// console.log(netice1); //26
// console.log(netice2); //6

// function isGoren() {}

// var numbers = [10, 20, 30, 40, 50, 60, 70];

// var netice1 = numbers.map(isGoren);

// var numbers2 = [10, 20, 30, 40, 50, 60, 70];
// var list = [];

// for (var el of numbers2) {
//   var result = el / 2;

//   list.push(result);
// }

// console.log(list);

// function isGoren2(el) {
//   var result = el * 2;
//   return result;
// }

// function isGoren3(el) {
//   var result = el + 10;
//   return result;
// }

// function isGoren4(el) {
//   var result = `Salam ${el} ededi!`;
//   return result;
// }

// var numbers = [10, 20, 30, 40, 50, 60, 70];

// var netice1 = numbers.map(function (el) {
//   var result = el / 2;
//   return result;
// }); //[5, 10, 15, 20, 25, 30, 35]

// var netice2 = numbers.map(function (el) {
//   var result = el * 2;
//   return result;
// }); //

// var netice3 = numbers.map(isGoren3); //
// var netice4 = numbers.map(isGoren4); //

// console.log(netice1);
// console.log(netice2);
// console.log(netice3);
// console.log(netice4);

// function isGorenB(x, y) {
//   return x + y;
// }

// var isGorenA = function (x, y) {
//   return x + y;
// };

// isGorenA(12, 3);

// Filter
var numbers = [10, null, 20, null, 30, 40, 50, 60, null, 70, 40, null, 40];
// var list = [];

// for (var el of numbers) {
//   if (el == 40) {
//     list.push(el);
//   }
// }

var filterList = numbers.filter(function (el) {
  return el !== null;
});

console.log(filterList);

// function myFilter(arr, cl) {
//   var list = [];

//   for (var i = 0; i < arr.length; i++) {
//     var el = arr[i];

//     var cavab = cl(el);

//     if (cavab == true) {
//       list.push(el);
//     }
//   }

//   return list;
// }

// function myMap(arr, cl) {
//   var list = [];

//   for (var i = 0; i < arr.length; i++) {
//     var el = arr[i];

//     var cavab = cl(el);

//     list.push(cavab);
//   }

//   return list;
// }
