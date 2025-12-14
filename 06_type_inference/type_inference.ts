// Type inference

// What
// - TypeScript can automatically infer the types of variables, function parameters, and return values based on the assigned values or function implementations.

// Why
// - Reduces the need for explicit type annotations, leading to cleaner and more concise code.
// - Maintains type safety by leveraging TypeScript's type inference capabilities.
// - Enhances developer productivity by minimizing boilerplate code.

// Example

// Variable with inferred type
let variable1 = "value"; 

// Array with inferred type
let array1 = [1, 2, 3, 4, 5];

// Object with inferred type
let object1 = {
  key1: "value1",
  key2: "value2",
};

// Function with inferred parameter
function function1(parameter1: number, parameter2: number) {
  return parameter1 + parameter2;
}