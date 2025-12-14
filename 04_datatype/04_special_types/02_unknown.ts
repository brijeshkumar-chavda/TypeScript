// unknown

// What
// - The `unknown` type in TypeScript is a special type that represents any value, similar to the `any` type. However, unlike `any`, values of type `unknown` cannot be used directly without first performing some type of checking or assertion. This makes `unknown` a safer alternative to `any`, as it forces developers to explicitly handle the type of the value before using it.

// Why
// - The `unknown` type is useful in scenarios where you want to accept values of any type but want to ensure that the type is checked before performing operations on those values. It helps maintain type safety while still allowing for flexibility in handling dynamic data.

// How
// - You can declare a variable with the `unknown` type by explicitly specifying it in the type annotation.
// - Before using a value of type `unknown`, you must perform type checks (e.g., using `typeof`, `instanceof`, or custom type guards) or use type assertions to narrow down the type to a more specific one.
// - This ensures that you only perform operations that are valid for the narrowed type, preventing runtime errors.

// Note
// - The `unknown` type is a safer alternative to `any` because it enforces type checking before usage.
// - It is recommended to use `unknown` instead of `any` whenever possible to maintain better type safety in your code.
// - It is dynamic so you can assign any datatype value to unknown type variable but when you want to use that variable you need to do type checking first.

// Syntax
// variableName: unknown;

// Example
let variable: unknown;

variable = 123;
console.log(variable);

variable = "value";
console.log(variable);

// Type checking before using the variable
if (typeof variable === "string") {
  // Now TypeScript knows `variable` is a string
  console.log("String length:", variable.length);
} else {
  console.log("Variable is not a string");
}