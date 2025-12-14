// void

// What
// - The `void` type in TypeScript represents the absence of a value. It is commonly used as the return type of functions that do not return a value.

// Why
// - The `void` type is useful for indicating that a function is intended to perform an action without returning any value. It helps improve code readability and maintainability by clearly specifying the function's behavior.

// How
// - You can declare a function with a return type of `void` by explicitly specifying it in the function signature.
// - When a function is declared with a return type of `void`, it should not return any value. If you attempt to return a value from such a function, TypeScript will raise a type error.

// Note
// - The `void` type is different from `undefined`. While `undefined` is a value that can be assigned to variables, `void` represents the absence of any value.
// - In TypeScript, a function with a return type of `void` can still return `undefined`, but it should not return any other value.

// Syntax
// function functionName(): void {
//   // function body
// }

// Example
function function1(): void {
  console.log("This function does not return a value.");
}

function1();