let x = 1;
x = -x;
alert( x ); // -1, unary negation was applied

let x2 = 1, y = 3;
alert( y - x ); // 2, binary minus subtracts values

// add +, sub -tract -, multiply *, divide /, remainder %, exponentiation **

let apples = "2";
let oranges = "3";

alert( apples + oranges ); // "23", the binary plus concatenates strings


let apples2 = "2";
let oranges2 = "3";

// both values converted to numbers before the binary plus
alert( +apples + +oranges ); // 5
