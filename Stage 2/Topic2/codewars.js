// Price of limones
// assert.strictEqual(limon(3, 3), 6);
// assert.strictEqual(limon(9, 5), 30);

function limon(quantity, price) {
  var pulsuzlimonlar = Math.floor(quantity / 3);

  var pullulimonlar = quantity - pulsuzlimonlar;

  return pullulimonlar * price;
}

function limon(quantity, price) {
  let free = Math.floor(quantity / 3);

  let notFree = quantity - free;
  let totalPrice = notFree * price;

  return totalPrice;
}

var result = limon(2, 3);
var result2 = limon(3, 3);
var result3 = limon(9, 5);
var result4 = limon(7, 3);

// console.log(result); //
// console.log(result2); //9
// console.log(result3); // 30

// Is he gonna survive?
// assert.strictEqual(hero(10, 5), true);
// assert.strictEqual(hero(7, 4), false);
// assert.strictEqual(hero(4, 5), false);
// assert.strictEqual(hero(100, 40), true);
// assert.strictEqual(hero(1500, 751), false);
// assert.strictEqual(hero(0, 1), false);

function hero(bullets, dragons) {
  //Get Coding!

  var result = bullets >= dragons * 2;

  return result;
}

hero(100, 40); //true
hero(1500, 751); //false
