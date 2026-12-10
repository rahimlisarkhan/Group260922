// var a = 5;
// var b = 4;

// var result = a + b;

// //======================

// console.log(result);

// var c = 6;
// var d = 9;

// var result = c + d;

// console.log(result);

// //======================

// var num1 = 2;
// var num2 = 1;

// var result = num1 + num2;

// console.log(result);

function calcTotal(n1, n2, operator) {
  var result;

  var numInt1 = parseInt(n1);
  var numInt2 = parseInt(n2);

  if (operator === 'topla') {
    result = numInt1 + numInt2;
  } else if (operator === 'cix') {
    result = numInt1 - numInt2;
  } else if (operator === 'vur') {
    result = numInt1 * numInt2;
  } else if (operator === 'bol') {
    result = numInt1 / numInt2;
  } else {
    console.log('Namelum operator:', operator);
  }

  console.log('Result:', result); //monitoring
}

// var userNum1 = prompt('Num1:'); //4
// var userNum2 = prompt('Num2:'); //2
// var userOperator = prompt('Operator yazin:');

// calcTotal(userNum1, userNum2, userOperator); // 16
// calcTotal(10, 2, 'cix'); // 8
// calcTotal(11, 6, 'vur'); // 66
// calcTotal(20, 5, 'bol'); // 4

// function truncate(sentence, maxLength) {
//   var result =
//     sentence.length >= maxLength
//       ? sentence.slice(0, maxLength) + '...'
//       : sentence;

//   console.log(result);
// }

// truncate('Lorem ipsum blablalbalblabla', 50);
// truncate('Loremipsum blablalbalblabla ', 8);

var numbers = ['hello', 2, 3, 4, 3, 5, 'say', 3, 3, 3]; // []

// for (var i = 0; i < numbers.length; i++) {
//   var el = numbers[i];

//   // console.log(el);

//   if (el == 'say') {
//     //logic... connect()
//     break;
//   }
// }

// for (var i = 0; i < numbers.length; i++) {
//   var el = numbers[i];

//   // console.log(el);

//   if (el == 'say') {
//     //logic... connect()
//     continue;
//   }

//   console.log('her element ucun qosuldu', el);
// }

// var aviableTimes = [4, 5, undefined, undefined, 6, 8, undefined];
// var sum = 0;

// for (el of aviableTimes) {
//   if (el == undefined) {
//     continue;
//   }

//   sum += el;
// }

// console.log(sum); // NaN. Not a Number

// function sum(a, b) {
//   var result = a + b;

//   // connecting...

//   // console.log(result);

//   return result;
// }

// var netice1 = sum(5, 6);

// console.log(netice1);

// var numbers = [1, 2, 3, 4];

// // numbers.pop();

// var sildiyi = numbers.pop();

// console.log(sildiyi);

// console.log(numbers);

// function calc(a, b, operator) {
//   if (operator === 'pas') {
//     return 0;
//   }

//   return a + b;
// }

// var result = calc(4, 2);

// console.log(result);

//======================

// 1. 3 dene array
var fruits = ['alma', 'armud', 'banan', 'nar', 'uzum'];
var numbers = [3, 7, 12, 25, 40];
var students = ['Ali', 'Leyla', 'Murad', 'Aysel', 'Kamran'];

// 2. Parametrden list alan ve for of ile log eden funksiya
function printList(list) {
  for (var item of list) {
    console.log(item);
  }
}

printList(fruits);
printList(numbers);
printList(students);
