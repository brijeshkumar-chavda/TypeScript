// String enums

// What
// - A string enum is a way to define a set of named constants with string values.

// Why
// - To create a collection of related constants that can be used throughout your code for better readability and maintainability, especially when the values need to be human-readable.

// How
// - Use the `enum` keyword followed by the enum name and a block containing the named constants. Each constant must be explicitly assigned a string value.

// Note
// - String enums do not have auto-incrementing behavior like numeric enums. Each constant must be assigned a unique string value.

// Syntax
// enum enumName {
//   constant1 = "value1",
//   constant2 = "value2",
//   constant3 = "value3",
//   ...
// }

// Example
enum enum1 {
  constant1 = "First Value",
  constant2 = "Second Value",
  constant3 = "Third Value",
}

console.log(enum1.constant1);
console.log(enum1.constant2);
console.log(enum1.constant3);