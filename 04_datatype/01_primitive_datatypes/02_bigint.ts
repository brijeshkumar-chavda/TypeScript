// BigInt

// Note
// - BigInt numbers can only perform operation with BigInt datatype
// - BigInt() constructor cannot be called with 'new' keyword
//   It throws TypeError: BigInt is not a constructor
//   This is because BigInt is a primitive type, not an object constructor

// Syntax
// Creating BigInt number using BigInt() constructor (without 'new')
let bigInt1: bigint = BigInt(123456789);

// ❌ This would throw an error:
// let bigIntError = new BigInt(123456789); // TypeError: BigInt is not a constructor

// Creating BigInt number using `n` at the end of the number
let bigInt2: bigint = 123456789n;
