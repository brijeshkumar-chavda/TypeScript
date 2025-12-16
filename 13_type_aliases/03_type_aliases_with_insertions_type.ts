// Type aliases with insertions type

// What
// - A type alias is a custom name for a specific type or a union of types with additional insertions.

// Why
// - To create more readable and maintainable code by giving meaningful names to complex types with insertions.

// How
// - Use the `type` keyword followed by the alias name and the type definition with insertions.

// Syntax
// type AliasName = datatype & { key: datatype };

// Example
type Value1 = string;
type Value2 = Value1 & {
  key1: number;
  key2: number;
  key3: number;
};

const variable1: Value2 = "abcd";
console.log(variable1);
