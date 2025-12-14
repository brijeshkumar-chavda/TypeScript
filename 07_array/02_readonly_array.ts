// Readonly arrays

// What
// - A readonly array is an array that cannot be modified after its creation.

// Why
// - To ensure that the contents of the array remain constant and are not accidentally changed.

// How
// - Use the `readonly` modifier or `ReadonlyArray<T>` type to declare a readonly array.

// Syntax
// array: readonly datatype[] = [elements];
// array: ReadonlyArray<datatype> = [elements];

// Example
const array1: readonly number[] = [1, 2, 3, 4, 5];
const array2: ReadonlyArray<number> = [1, 2, 3, 4, 5];