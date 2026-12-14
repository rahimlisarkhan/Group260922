// console.log(Math);

// var randomNum = Math.random() * 10;

// // var tamEded = Math.ceil(randomNum); // 2.1 - 3
// // var eded = Math.floor(randomNum); // 2.9 - 2
// // var eded = Math.round(randomNum); // 2.3 - 2

// var numbers = [22, 12, 33, 2, 7, 1];

// var a = -121;

// // var maxEded = Math.max(...numbers);
// // var maxEded = Math.min(...numbers);
// // var eded = Math.abs(a);
// // var eded = Math.sqrt;

// console.log(eded);

var students = ['John', 'Maryam', 'Ayse', 'Gunel'];

// var index = 0;

// students[index]; // John

var randomNum = Math.random() * students.length;

var randomIndex = Math.floor(randomNum);

var randomStudent = students[randomIndex];

var userStudent = prompt('Sizde texmininizi yazin.');

if (userStudent == randomStudent) {
  console.log('Duz tapdiz');
} else {
  console.log('sehf');
}
console.log(randomStudent);
