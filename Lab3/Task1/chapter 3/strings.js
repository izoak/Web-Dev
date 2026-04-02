function sum(a, b) {
  return a + b;
}

alert(`1 + 2 = ${sum(1, 2)}.`); // 1 + 2 = 3.

let guestList = `Guests:
 * John
 * Pete
 * Mary
`;

alert(guestList); // a list of guests, multiple lines

let str = `Hello`;

// the first character
alert( str[0] ); // H
alert( str.at(0) ); // H

// the last character
alert( str[str.length - 1] ); // o
alert( str.at(-1) );

let str2 = `Hello`;

alert( str2[-2] ); // undefined
alert( str2.at(-2) ); // l

for (let char of "Hello") {
  alert(char); // H,e,l,l,o (char becomes "H", then "e", then "l" etc)
}

alert( 'Interface'.toUpperCase() ); // INTERFACE
alert( 'Interface'.toLowerCase() ); // interface
alert( 'Interface'[0].toLowerCase() ); // 'i'

let str3 = 'Widget with id';

alert( str3.indexOf('Widget') ); // 0, because 'Widget' is found at the beginning
alert( str3.indexOf('widget') ); // -1, not found, the search is case-sensitive

alert( str3.indexOf("id") ); // 1, "id" is found at the position 1 (..idget with id)

let str4 = 'Widget with id';

alert( str4.indexOf('id', 2) ) // 12


let str5 = 'As sly as a fox, as strong as an ox';
let target = 'as'; // let's look for it
let pos = 0;
while (true) {
  let foundPos = str5.indexOf(target, pos);
  if (foundPos == -1) break;

  alert( `Found at ${foundPos}` );
  pos = foundPos + 1; // continue the search from the next position
}

let str6 = "Widget with id";

if (str6.indexOf("Widget") != -1) {
    alert("We found it"); // works now!
}

alert( "Widget with id".includes("Widget") ); // true
alert( "Hello".includes("Bye") ); // false

alert( "Widget".includes("id") ); // true
alert( "Widget".includes("id", 3) ); // false, from position 3 there is no "id"

let str7 = "stringify";
alert( str7.slice(0, 5) ); // 'strin', the substring from 0 to 5 (not including 5)
alert( str7.slice(0, 1) ); // 's', from 0 to 1, but not including 1, so only character at 0

let str8 = "stringify";

// these are same for substring
alert( str8.substring(2, 6) ); // "ring"
alert( str8.substring(6, 2) ); // "ring"

// ...but not for slice:
alert( str8.slice(2, 6) ); // "ring" (the same)
alert( str8.slice(6, 2) ); // "" (an empty string)

let str9 = "stringify";
alert( str9.substr(2, 4) ); // 'ring', from the 2nd position get 4 characters