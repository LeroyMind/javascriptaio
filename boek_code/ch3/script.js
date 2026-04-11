/* 
STRING METHODS

charAt --> position of char in string
concat --> concat string to string
indexOf --> position of string in string (first occurance)
split --> splits string
substring --> extracts part of string
slice --> same as substring, but returns an empty string is first > second
replace --> replaces a string in a string
toLowerCase --> strong to lower case
toUpperCase --> string to upper case
*/

let orderTotal = 39.99;
let itemPurchased = 'JavaScript All-in-one For Dummies';
let customer = 'Joe Q. Developer';

let thankYou = `${customer}, thank you for your order of ${itemPurchased}. Your payment of ${orderTotal} was succesfull`;

console.log(thankYou.substring(thankYou.indexOf('JavaScript'),thankYou.indexOf('. Your payment')));


/* 
NUMBER METHODS
parseInt --> turns a value into an integer (dicarding all behind becimalpoint)
parseFloat --> turns value (e.g. string) into float.
bigInt --> place n behind number.
*/

const maxSafeInteger =  2 ** 53 - 1;
const minSafeInteger = -maxSafeInteger;

const safeIntegerRange = `The safe integer range in JavaScript is between ${minSafeInteger} and ${maxSafeInteger}. 
For any number above or under this number you should use bigInt.`;

console.log(safeIntegerRange);

// parseFloat usecase
let tip = "8.50";
let total = 40;
let tax = 0;

let orderSum = tip + total + tax;
let orderSumCorrect  = parseInt(tip) + total + tax;
console.log(orderSum, orderSumCorrect);

