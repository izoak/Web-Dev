alert(Infinity);


// BigInt
const bigInt = 1234567890123456789012345678901234567890n;

// str
let str = "hello";
let str2 = 'single quotes are also fine';
let phrase =  `can embed another ${str}`; // can embed variables and expressions

let name = "Ilya";
alert( `hello ${name}` ); // hello Ilya
alert( `the result is ${1 + 2}` ); // the result is 3

// bool

let nameFieldChecked = true; // yes, name field is checked
let ageFieldChecked = false; // no, age field is not checked

let isGreater = 4 > 1;
alert( isGreater ); // true

// null
let age = null;
alert(age); // null

// undefined
let age2;
alert(age2); // undefined

// typeof
typeof undefined // "undefined"
typeof 0 // "number"
typeof 10n // "bigint"
typeof true // "boolean"
typeof "foo" // "string"
typeof Symbol("id") // "symbol"
typeof Math // "object"  (1)
typeof null // "object"  (2)
typeof alert // "function"  (3)