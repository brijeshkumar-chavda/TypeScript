// Merge Interfaces

// Note
// - When two interfaces with the same name are declared, TypeScript merges them into a single interface containing all properties from both declarations.

// Example
interface Interface1 {
  keyA1: string;
  keyA2: number;
}

interface Interface1 {
  keyB1: boolean;
  keyB2: string[];
}

function function1(object: Interface1) {
  object.keyA1;
  object.keyA2;
  object.keyB1;
  object.keyB2;
}
