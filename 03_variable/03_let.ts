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
let variable1: string;
variable1 = "value1";

// Re-assigned
variable1 = "value2";

// Redeclared in same scope
// let name: string = "another value";

// Redeclared in different scope
{
  let name: string = "value3";
}
