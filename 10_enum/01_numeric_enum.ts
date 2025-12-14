// Numeric enums

// What
// - A numeric enum is a way to define a set of named constants with numeric values.

// Why
// - To create a collection of related constants that can be used throughout your code for better readability and maintainability.

// How
// - Use the `enum` keyword followed by the enum name and a block containing the named constants. By default, the first constant is assigned the value `0`, and each subsequent constant is incremented by `1`.

// Note
// - You can explicitly set the value of any constant in the enum.
// - After that custom value, the subsequent constants will continue incrementing from that value.

// Syntax
// enum enumName {
//   constant1,
//   constant2,
//   constant3,
//   ...
// }

// Example
enum enum1 {
  constant1,
  constant2 = 123,
  constant3,
}

console.log(enum1.constant1);
console.log(enum1.constant2);
console.log(enum1.constant3);
