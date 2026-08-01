// let a = 10 ;
// let a = 12 ;

// for (let i = 0; i < 3; i++) {
//     setTimeout(() => console.log(i), 100);
// }

// for (var i = 0; i < 3; i++) {
//     // setTimeout(() => console.log(i), 100);
//     console.log(i);
// }




// ✅ 1. Variable Behaviour Exercise
// Write a program to:
// Declare a variable using var, let, and const
// Try:
// Re-declaration
// Re-assignment
// Print outputs and explain behaviour through console logs

console.log("var");

// var declaration
var a = 10;
console.log("initial value of a", a);

// re-declaration
var a = 20;
console.log("a after re declaration", a);

// re-assignment
a = 30;
console.log("a after reassigning", a);
console.log("\n");

console.log("\nlet");

// let declaration
let b = 10;
console.log("initial value of b", b);

// re-declaration (not allowed)
// let b = 20;  //   will throw an error

// re-assignment (allowed)
b = 20;
console.log("b after reassigning ", b);

console.log("\n");

console.log("\nconst");

// const declaration
const c = 10;
console.log("initial value of c ", c);

// re-declaration (NOT allowed)
// const c = 20;  //  Error

// re-assignment (NOT allowed)
// c = 30;  //  Error

console.log("final value of c ", c);

console.log("\n");





// ✅ 2. Data Type Identification Program
// Write a program that:
// Declares variables of different types:
// string, number, boolean, undefined, null
// Uses typeof to print their types
// Observes and comments:
// What is the type of null?

let str = "Amol"; // string
let num = 7; // number
let isTrue = true; // boolean
let und; // undefined
let nullValue = null; // null
let bigIntVal = 1234567890123456789012345678901234567890n;
let bigIntVal1 = BigInt("1234567890123456789012345678901234567890");
let sbl = Symbol("mySymbol"); // symbol

console.log(str, " Type: ", typeof str);
console.log(num, " Type: ", typeof num);
console.log(isTrue, " Type: ", typeof isTrue);
console.log(und, " Type: ", typeof und);
console.log(nullValue, " Type: ", typeof nullValue);
console.log(bigIntVal, " Type: ", typeof bigIntVal);
console.log(bigIntVal1, " Type: ", typeof bigIntVal1);
console.log(sbl, " Type: ", typeof sbl);

console.log("\n");






// 3. Operator Practice
// Create a program that:
// Takes two numbers and performs:
// Addition, subtraction, multiplication, division
// Increment (pre & post)
// Comparison (==, ===, >, <)
// Print results clearly

let num1 = 10;
let num2 = 5;

console.log("num1 =", num1);
console.log("num2 =", num2);
console.log("\n");

// Arithmetic Operations
console.log("addition:", num1 + num2);
console.log("subtraction:", num1 - num2);
console.log("multiplication:", num1 * num2);
console.log("division:", num1 / num2);

// Increment Operations
console.log("\n");

let pre = 10;
let post = 10;

// Pre-increment
console.log("Pre increment ", ++pre); // first increment, then use
console.log("\n");

// Post-increment
console.log("Post increment", post++); // use first, then increment
console.log("Value after post-increment", post);

// Comparison Operations
console.log("\n");

console.log("num1 == num2:", num1 == num2); // loose comparison
console.log("num1 === num2:", num1 === num2); // strict comparison
console.log("num1 > num2:", num1 > num2);
console.log("num1 < num2:", num1 < num2);

console.log("\n");







// ✅ 4. Template Literal & String Handling
// Write a program to:
// Declare variables: name, role, experience
// Print a sentence like:
// Hi, I am Swapnil, working as a Senior Manager with 10 years of experience.
// Use:
// Template literals (backticks)
// Multi-line string

let name = "Amol";
let role = "Analyst";
let experience = 1;

let intro = `Hi, I am ${name}, working as a ${role} with ${experience} years of experience.`;
console.log(intro);
console.log("\n");

let multiLine = `
Hi, I am ${name}.
I work as a ${role}.
I have ${experience} years of experience.
`;

console.log(multiLine);






// ✅ 5. Optional Chaining & Default Value
// Write a program:
// JavaScript

// const user = {

//   name: "John"

// };

// Tasks:
// Try accessing: user.address.city → observe error
// Fix it using optional chaining (?.)
// Use nullish coalescing (??) to print:
// City: Not Available

const user = {
  name: "John",
  
};

//  Direct access (will cause error if address or city is missing)
// console.log(user.address.city);

//   optional chaining--if value is present then it will print else it will print undefined
let city = user.address?.city;

console.log("City: ", city);

//  Using nullish coalescing --sets defaul val if null or undefined 
let finalCity = user.address?.city ?? "Not Available";

console.log("City: ", finalCity);











// LEETCODEDaily
// You are given a string s consisting of lowercase English letters and the special characters: *, #, and %.

// Build a new string result by processing s according to the following rules from left to right:

// If the letter is a lowercase English letter append it to result.
// A '*' removes the last character from result, if it exists.
// A '#' duplicates the current result and appends it to itself.
// A '%' reverses the current result.
// Return the final string result after processing all characters in s.
// Example 1:

// Input: s = "a#b%*"

// Output: "ba"

// Explanation:

// i	s[i]	Operation	Current result
// 0	'a'	Append 'a'	"a"
// 1	'#'	Duplicate result	"aa"
// 2	'b'	Append 'b'	"aab"
// 3	'%'	Reverse result	"baa"
// 4	'*'	Remove the last character	"ba"
// Thus, the final result is "ba".

// Example 2:

// Input: s = "z*#"

// Output: ""

// Explanation:

// i	s[i]	Operation	Current result
// 0	'z'	Append 'z'	"z"
// 1	'*'	Remove the last character	""
// 2	'#'	Duplicate the string	""
// Thus, the final result is "".
// Constraints:
// 1 <= s.length <= 20
// s consists of only lowercase English letters and special characters *, #, and %.


var processStr = function(s) {
    let res = "" ;
    for(let i = 0 ; i < s.length ; ++i){
        if(s.charAt(i) >= 'a' && s.charAt(i) <= 'z'){
            res = res.concat(s.charAt(i)) ;
        }
        if(s.charAt(i) == '*'){
            res = res.length > 0 ? res.slice(0, res.length - 1) : res ; 
        }
        if(s.charAt(i) == '#'){
            res = res.concat(res) ; 
        }
        if(s.charAt(i) == '%'){
            res = res.split("").reverse().join("") ; 
        }

    }
    return res ;
};