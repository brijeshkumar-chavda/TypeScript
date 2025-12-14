// any

// What
// - The `any` type in TypeScript is a special type that allows a variable to hold values of any type without type checking. It effectively turns off type checking for that variable, allowing for greater flexibility but at the cost of losing type safety.

// Why
// - The `any` type is useful in scenarios where you need to work with dynamic data, such as when dealing with third-party libraries, JSON data, or when migrating JavaScript code to TypeScript. It allows developers to bypass the strict type system when necessary.

// How
// - You can declare a variable with the `any` type by explicitly specifying it in the type annotation or by omitting the type annotation altogether (which defaults to `any`).
// - Variables of type `any` can be assigned values of any type, and you can perform any operations on them without TypeScript raising type errors.

// Note
// - While the `any` type provides flexibility, it should be used sparingly as it undermines the benefits of TypeScript's static type checking. Overuse of `any` can lead to runtime errors that TypeScript is designed to prevent.
// - It's often better to use more specific types or union types to maintain some level of type safety while still allowing for flexibility.

// Syntax
// variableName: any;

// Example
let variable: any;

variable = 123;
console.log(variable);

variable = "value";
console.log(variable);

