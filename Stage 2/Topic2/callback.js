var numbers = [1, 3, 4, 4, 5];

function A(parametr) {
  parametr();
}

function B() {
  console.log('Salam men B()');
}

A(B);
