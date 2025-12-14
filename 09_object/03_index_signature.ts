// Index Signature

// What
// - An index signature allows you to define the types of keys and values for objects with dynamic property names.

// Why
// - To enable the creation of objects where the property names are not known in advance, but the types of the keys and values are consistent.

// How
// - Use square brackets `[]` to define the key type and specify the value type after a colon `:` in the object type definition.

// Syntax
// object: { [key: keyType]: valueType } = { key1: value1, key2: value2, ... };

// Note
// - The key type is usually `string` or `number`, but can also be `symbol`.

// Example
const object1: { [key: string]: string } = {
  key1: "value1",
  key2: "value2",
  key3: "value3",
};
