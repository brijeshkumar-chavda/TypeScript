// Symbol

// What
// - In TypeScript, symbols are unique and immutable primitive values that represent unique tokens.

// Why
// - Symbols are used to create unique identifiers, which can be used as property keys for object properties. They help prevent naming collisions and enable the creation of private object members.

// How
// - Symbols are created using the Symbol() constructor, which returns a unique symbol value.
// - Symbols can be used as property keys, function names, or any other identifier in your program.
// - Symbols are compared using strict equality (===), which ensures that only identical symbol values are considered equal.

// Note
// - Symbol doesn't use `new` keyword. Because it's an primitive datatype.
// - Primitive datatype doesn't required the `new` keyword. Because they are basic, immutable values.
// - Only Object, Array and Function need it because The new keyword is used to create instances.

// Syntax
// - Symbols are created using the Symbol() construction, optionally with a description as an argument. Each symbol value returned by Symbol() is guaranteed to be unique.
const uniqueKey: symbol = Symbol("description argument");

// Example
const car: {
  make: string;
  model: string;
  year: number;
  [key: symbol]: string;
} = {
  make: "BMW",
  model: "M3 GTR",
  year: 2005,
};

// Create a unique symbol for the identifier
const carId = Symbol("Blacklist No.1");

// Add the identifier to the car using the symbol
car[carId] = "Legendary Car";

// Access the symbol property
console.log(car[carId]);

// Log the car object
console.log(car);

// Q. Why you see Symbol(Blacklist No.1) instead of "carId"?
// - When you use a symbol as a property key, the object stores the SYMBOL VALUE itself, not the variable name
// - The variable name (carId) is just a reference in your code to access the symbol
// - When displayed, it shows Symbol(description) where "description" is the string you passed to Symbol()
// - The object doesn't know or care about your variable name - it only knows about the symbol value

// - The symbol property will not show up in a normal object log (it's non-enumerable).
// - To see symbol properties, use Object.getOwnPropertySymbols(car).
// - If you run the in browser you wan't able to see the key which is created using the symbol. But if you run it using the nodejs you and clearly see the hidden key which are created using the symbol.

console.log(Object.getOwnPropertySymbols(car));
