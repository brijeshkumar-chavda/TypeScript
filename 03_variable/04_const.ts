// const

// Note
// - It must be declared and initialized at the same time.
// - It can not be re-assigned.
// - It can not be redeclared in same scope (not recommended).
// - It can be redeclared in different scope.
// - It has block scope.

// Syntax
// const variableName: dataType = value;

// Example

// Declared and initialized at the same time
const name: string = "value1";

// Re-assigned
// name = "value2";

// Redeclared in same scope
// const name: string = "another value";

// Redeclared in different scope
{
  const name: string = "value2";
}
