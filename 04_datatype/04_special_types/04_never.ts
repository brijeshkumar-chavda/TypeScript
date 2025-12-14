// never

// What
// - The `never` type in TypeScript represents values that never occur. It is used to indicate that a function does not return a value, either because it always throws an error or because it has an infinite loop. The `never` type is a subtype of every other type, meaning that it can be assigned to any type, but no type can be assigned to `never` except `never` itself.

// Why
// - The `never` type is useful for functions that are not expected to return a value, such as functions that always throw an error or have infinite loops. It helps improve code readability and maintainability by clearly specifying the function's behavior.

// How
// - You can declare a function with a return type of `never` by explicitly specifying it in the function signature.
// - When a function is declared with a return type of `never`, it should either throw an error or have an infinite loop. If you attempt to return a value from such a function, TypeScript will raise a type error.

// Note
// - The `never` type is different from `void`. While `void` represents the absence of a value, `never` represents values that never occur.
// - The `never` type is often used in conjunction with union types to indicate that certain code paths are unreachable.

// Syntax
// function functionName(): never {
//   // function body
// }

// Example
function throwError(message: string): never {
  throw new Error(message);
}

function infiniteLoop(): never {
  while (true) {
    // Infinite loop
  }
}

// Uncommenting the following lines will demonstrate the functions
// throwError("This is an error message.");
// infiniteLoop();