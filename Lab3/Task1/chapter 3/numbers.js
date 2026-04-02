let billion = 1000000000;
let billion2 = 1_000_000_000;
let billion3 = 1e9;
alert( 7.3e9 );

let num = 255;

alert( num.toString(16) );  // ff
alert( num.toString(2) );   // 11111111

let num2 = 1.23456;

alert( Math.round(num2 * 100) / 100 ); // 1.23456 -> 123.456 -> 123 -> 1.23

alert( isFinite("15") ); // true
alert( isFinite("str") ); // false, because a special value: NaN
alert( isFinite(Infinity) ); // false, because a special value: Infinity

alert( parseInt('100px') ); // 100
alert( parseFloat('12.5em') ); // 12.5

alert( parseInt('12.3') ); // 12, only the integer part is returned
alert( parseFloat('12.3.4') ); // 12.3, the second point stops the reading

alert( Math.random() ); // 0.1234567894322
alert( Math.random() ); // 0.5435252343232
alert( Math.random() ); // ... (any random numbers)

alert( Math.max(3, 5, -10, 0, 1) ); // 5
alert( Math.min(1, 2) ); // 1

alert( Math.pow(2, 10) ); // 2 in power 10 = 1024