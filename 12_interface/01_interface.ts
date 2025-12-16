// Interface

// What
// - An interface is a structure that defines the shape of an object, specifying the types of its properties and methods.

// Why
// - To enforce a contract for objects, ensuring they have specific properties and methods with defined types.

// How
// - Use the `interface` keyword followed by the interface name and a block containing property and method definitions.

// Syntax
// interface InterfaceName {
//   property1: datatype;
//   property2: datatype;
//   method1(param1: datatype): returnType;
//   method2(param1: datatype, param2: datatype): returnType;
// }

// Example
interface Interface1 {
  key1: string;
  key2: number;
  method(parameter: string): void;
}

const object1: Interface1 = {
  key1: "vale1",
  key2: 123,
  method(parameter: string) {
    console.log(`${this.key1}`);
    console.log(`${this.key2}`);
    console.log(`${parameter}`);
  },
};

object1.method("I am parameter's value");
