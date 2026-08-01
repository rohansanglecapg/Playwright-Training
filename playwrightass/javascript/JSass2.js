// //factory functions
// function createStudent(name, address) {
//   return {
//     name: name,
//     address: address,
//   };
// }

// let student1 = createStudent("Rohan", { city: "pune", pin: 411057 });
// console.log(student1.address.pin);
// console.log(student1);
// console.log(student1.address.city);
// console.log(typeof student1);

// // constructor functions
// function Student1(name, address) {
//   this.name = name;
//   this.address;
// }

// let student2 = new Student1("Anish", { city: "punr", pin: 441110 });
// console.log(student2.name);
// console.log(student2?.address ?? "No address given");

// student2.address = { city: "punr", pin: 441110 };
// console.log(student2?.address ?? "No address given");

// // res paramater
// function sum(...numN) {
//   console.log(arguments.length);
//   let sum = 0;
//   for (let i = 0; i < arguments.length; i++) {
//     sum += arguments[i];
//   }
//   return sum;
// }

// let total = sum(1, 2, 3, 5, 5, 77, 55, 4, 33, 22, 2);
// console.log(total);

// Arrow functions
// let add = (a, b) => {
//   a + b;
// };

// console.log(add(3, 6));

// imports
// import  {processStr} from './playwright_js_15_06.js' ; //this will run whole playwright_js_15_06.js file

// let x = processStr("a#b%*") ;
// console.log(x) ;

// 1. Function Creation
// Problem
// Create a function to add two numbers.

// Steps
// Create function
// Pass values
// Print result
function add(a, b) {
  return a + b;
}

let result = add(5, 3);
console.log(result);

// 2. Parameter Behaviour
// Problem
// Test function with missing and extra parameters.

// Steps
// Create function
// Call with different argument counts
// Observe output
function test(a, b) {
  console.log("a:", a);
  console.log("b:", b);
  console.log("-------------------");
}

test(5, 10);
test(5);
test();
test(5, 10, 20, 30);

// 3. Default Parameter
// Problem
// Use default value in function.

// Steps
// Create function (n2 = 100)
// Call with 1 and 2 arguments
// Compare results
function add(n1, n2 = 100) {
  return n1 + n2;
}
console.log(add(10, 20)); // 30
console.log(add(10)); // 110

// 4. Anonymous Function
// Problem
// Assign function to variable.

// Steps
// Create anonymous function
// Call it
// Print result
let anonymous = function (a, b) {
  return a + b;
};

let res = anonymous(5, 7);
console.log(res);

// 5. Arrow Function
// Problem
// Convert normal function to arrow function.

// Steps
// Rewrite syntax
// Execute
// --normal function
function sub(a, b) {
  return a - b;
}
console.log(sub(3, 7));

let res1 = (a, b) => a - b;
console.log(res1);


// 6. Rest Parameter
// Problem
// Add multiple numbers.

// Steps
// Use ...params
// Loop through values
// Calculate sum

function sum(...nums) {
  let total = 0;

  for (let num of nums) {
    total += num;
  }

  return total;
}

console.log(sum(1, 2, 3));
console.log(sum(5, 10, 15, 20));





// imports
import  {processStr} from './playwright_js_15_06.js' ; //this will run whole playwright_js_15_06.js file

let x = processStr("a#b%*") ;
console.log(x) ;



// 8. Callback Function
// Problem
// Pass function as argument.

// Steps
// Create main function
// Pass callback
// Execute flow
function processUser(name, callback) {
  console.log("Processing user...");
  callback(name);
}

function greet(name) {
  console.log("Hello " + name);
}

processUser("Rohan", greet);

// It was a very good session. Shubhangi explained the concepts in a clear and well-structured manner— aaaand yess, overall it was great.
