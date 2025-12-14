// let

// Note
// - It can be initialized later.
// - It can be re-assigned.
// - It can be redeclared in same scope (not recommended).
// - It can be redeclared in different scope.
// - It has block scope.

// Syntax
// let variableName: dataType = value;

// Example

// Initialized later
let name: string;
name = "value1";

// Re-assigned
name = "value2";

// Redeclared in same scope
// let name: string = "another value";

// Redeclared in different scope
{
  let name: string = "value3";
}
