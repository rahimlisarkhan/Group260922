//====Ex 1
// var students = [
//   'John',
//   'Marry',
//   'Tom',
//   'Nuraddin',
//   'Gunel',
//   'Fuad',
//   'Ayten',
//   'Aytekin',
// ];

// var resultStudents = [];

// for (var count = 0; count < students.length; count += 1) {
//   var el = students[count]; // Ayten

//   var lilName = el.toLowerCase(); // ayten

//   var isHas = lilName.includes('a'); //true

//   if (isHas) {
//     resultStudents.push(el);
//   }
// }

// console.log(resultStudents);

// for (var count = 20; count >= 0; count -= 1) {
//   console.log(count);
// }

//====Ex 2
// var numbers = [2, 4, 5, 7, 12, 11, 15, 34, 21, 55, 43];
// var list = [];

// for (var i = 0; i < numbers.length; i++) {
//   var num = numbers[i];

//   if (num % 3 == 0 && num % 5 == 0) {
//     list.push(num);
//   }
// }

// console.log(list);

// var result = 12 % 2;
// console.log(result);

// if (result == 0) {
//   // ...
// } else {
//   // ...
// }

// var a = 5

// a++
// // a+=1
// // a = a + 1

// console.log(a);//6
//====Ex 3

// var numbers = [2, 4, 5, 7, 12, 11, 15, 34, 21, 55, 43];
// var sum = 0;

// for (var i = 0; i < numbers.length; i++) {
//   var num = numbers[i];

//   sum += num;
// }

// console.log('SUM:', sum);

//====Ex 4
// var numbers = [2, 4, 5, 7, 12, 11, 15, 34, 21, 55, 43];
// var list = [];

// for (var i = 0; i < numbers.length; i++) {
//   var num = numbers[i];

//   var result = `<div class='bg-danger'>${num}</div>`;

//   list.push(result);
// }

// document.body.innerHTML = list.join(''); // pass to screen
// console.log('list:', list);

// var fullname = 'Gunel';

// var result = `Hormetli ${fullname}! Sizi ...`;

// var numbers = [2, 4, 5, 7, 12, 11, 15, 34, 21, 55, 43];
// var list = [];

// var i = 0;

// while (i < numbers.length) {
//   // while (list.length < numbers.length) {
//   var num = numbers[i];

//   var result = num * 10;

//   list.push(result);
//   i++;
// }

// for (var i = 0; i < numbers.length; i++) {
//   var num = numbers[i];

//   var result = num * 10;

//   list.push(result);
// }

// for (var num of numbers) {
//   var result = num * 10;

//   list.push(result);
// }

// for (var i in numbers) {
//   var num = numbers[i];

//   var result = num * 10;

//   list.push(result);
// }

console.log(list);
