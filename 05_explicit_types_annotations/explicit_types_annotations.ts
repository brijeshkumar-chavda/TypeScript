// Explicit type annotations in

// What
// - TypeScript allow developers to specify the types of variables, function parameters, and return values.

// Why
// - Enhances code readability and maintainability.
// - Helps catch type-related errors during development.
// - Provides better tooling support, such as autocompletion and type checking.

// Example

// Variable with explicit type annotation
let username: string = "value";

// Array with explicit type annotation
let array1: number[] = [1, 2, 3, 4, 5];

// Object with explicit type annotation
interface interface1 {
  key1: string;
  key2: string;
}

let object1: interface1 = {
  key1: "value1",
  key2: "value2",
};

// Function with explicit parameter and return type annotations
function function1(parameter1: number, parameter2: number): number {
  return parameter1 + parameter2;
}
