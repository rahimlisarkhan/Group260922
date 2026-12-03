var str = 'hello world bla';
var numbers = [1, 2, 3, 4, 5, 6];

// str[0] = 'G';

// var result = str[0];

// var result = str.startsWith('a'); //false
// var result = str.startsWith('h'); // true
// var result = str.endsWith(' '); //false
// var result = str.replace('l', 'd'); //
// var result = str.replaceAll('l', 'd'); //false
// var result = str.concat(' Here'); //false
// var result = str.trim(); //false
// var result = str.includes('e'); //true
// var result = str.indexOf('o'); //6
// var result = str.split(' '); //6
// var result = str.repeat(3); //6
// var result = str.repeat(3); //6
// var result = numbers.join('-');

// var result = 2 + 4; //6
// var result = 2 + '4'; //24
// var result = 'Hello' + ' World'; // Hello World

// var result = str.length;

// var str2 = '5';
// var result = str2.padStart(3, '0');

// var sentences = 'Lorem ipsum bla bla bla blablalbalbla';
// var result = '';

// if (sentences.length > 15) {
//   result = sentences.slice(0, 15) + '...';
// } else {
//   result = sentences;
// }

// console.log(result);

// var monthIndex = 2;
// var result = '';

// if (monthIndex == 0) {
//   result = 'Jan';
// } else if (monthIndex == 1) {
//   result = 'Feb';
// } else if (monthIndex == 2) {
//   result = 'Mar';
// } else {
//   alert('Sehf index');
// }

// switch (monthIndex) {
//   case 0:
//     result = 'Jan';
//     break;
//   case 1:
//     result = 'Feb';
//     break;
//   case 2:
//     result = 'Mar';
//     break;
//   default:
//     alert('Sehf index');
// }

// var months = {
//   0: 'Jan',
//   1: 'Feb',
//   2: 'Mar',
//   age: 33,
// };

// months[0]; //Jan
// months[1]; //Feb
// months['age']; //33

// months[monthIndex]; // Mar

// console.log(result);

var sentences = 'Lorem ipsum bla bla bla blablalbalbla';
var result;

if (sentences.length > 15) {
  result = sentences.slice(0, 15) + '...';
} else {
  result = sentences;
}

var result2 =
  sentences.length > 15 ? sentences.slice(0, 15) + '...' : sentences;

// console.log(result2);

var role = 'EMPLOYEE';

var result =
  role == 'ADMIN'
    ? 'Butun herseye icazesi var'
    : 'Admin olmadiginiz ucun admin terefinden verilenlere icazeniz olacaq';

// alert(result);

// var result3 = 'Hello' - 3; //NaN - Not a Number
// var result3 = undefined + 3; //NaN - Not a Number

// console.log(result3);

var phone = '994-51-222-33.12';

// var result1 = phone.replaceAll('-', '');

// var result2 = result1.replaceAll('.', '');

// var result3 = '+' + result2;
var result3 = '+' + phone.replaceAll('-', '').replaceAll('.', '');
var cleanPhone = phone.split('-').join('').split('.').join('');

// ["994","51","222","33.12"]
// "9945122233.12"
// ["9945122233","12"]
// "994512223312"

console.log(result3);

var result = '+994512223312';
