// Readonly tuples

// What
// - A readonly tuple is a tuple that cannot be modified after its creation.

// Why
// - To ensure that the contents of the tuple remain constant and are not accidentally changed.

// How
// - Use the `readonly` modifier before the tuple type to declare a readonly tuple.

// Syntax
// tuple: readonly [datatype1, datatype2, ...] = [element1, element2, ...];

// Example
const readonlyTuple1: readonly [number, string, boolean] = [1, "Hello", true];
const readonlyTuple2: readonly [string, number] = ["Age", 30];