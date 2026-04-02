function showMessage() {
    alert( "Hello everyone!" );
}
showMessage();

function showMessage2() {
  let message = "Hello, I'm JavaScript!"; // local variable

  alert( message );
}

showMessage2();
alert( message ); // <-- Error! The variable is local to the function


let userName = 'John';

function showMessage3() {
  let message = 'Hello, ' + userName;
  alert(message);
}

showMessage3(); // Hello, John

function showMessage4(from, text) {
  alert(from + ': ' + text);
}
showMessage4('Ann', 'Hello!'); // Ann: Hello!
showMessage4('Ann', "What's up?"); // Ann: What's up?

function sum(a, b) {
  return a + b;
}
let result = sum(1, 2);
alert( result ); // 3

function checkAge(age) {
  if (age >= 18) {
    return true;
  } else {
    return confirm('Do you have permission from your parents?');
  }
}

let age = prompt('How old are you?', 18);

if ( checkAge(age) ) {
  alert( 'Access granted' );
} else {
  alert( 'Access denied' );
}