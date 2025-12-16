// Type aliases with Union Types

// What
// - A type alias is a custom name for a specific type or a union of types.

// Why
// - To create more readable and maintainable code by giving meaningful names to complex types.

// How
// - Use the `type` keyword followed by the alias name and the type definition.

// Syntax
// type AliasName = datatype1 | datatype2 | ... ;

// Example
type Value = string | number;

const variable1: Value = "abcd";
const variable2: Value = 1234;
