var students = [
  'John',
  'Marry',
  'Tom',
  'Nuraddin',
  'Gunel',
  'Fuad',
  'Ayten',
  'Aytekin',
];

var resultStudents = [];

for (var count = 0; count < students.length; count += 1) {
  var el = students[count]; // Ayten

  var lilName = el.toLowerCase(); // ayten

  var isHas = lilName.includes('a'); //true

  if (isHas) {
    resultStudents.push(el);
  }
}

console.log(resultStudents);

// for (var count = 20; count >= 0; count -= 1) {
//   console.log(count);
// }
