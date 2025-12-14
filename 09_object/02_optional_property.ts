// Optional properties in object

// What
// - An optional property in an object is a property that may or may not be present.

// Why
// - To allow flexibility in object structures where certain properties are not always required.

// How
// - Use the `?` symbol after the property name in the type definition to indicate that it is optional.

// Syntax
// object: { key1?: datatype; key2?: datatype; ... } = { key1: value1, key2: value2, ... };

// Note
// - When accessing an optional property, TypeScript will infer that it may be `undefined`, so you may need to handle that case.

// Example
const object1: { key1?: string; key2?: string } = { key1: "value" };
const object2: { key1?: string; key2?: string } = { key2: "value" };