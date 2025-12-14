// Extending interfaces

// Syntax
// interface InterfaceName1 extends InterfaceName2, InterfaceName3, ... {
//   // additional properties and methods
// }

// Example
interface Parent {
  parentKey1: string;
  parentKey2: string;
}

interface Child extends Parent {
  childKey1: string;
  childMethod(parameter: string): void;
}

const object1: Child = {
  parentKey1: "I am Parent Key 1",
  parentKey2: "I am Parent Key 2",
  childKey1: "I am Child Key 1",
  childMethod(parameter: string) {
    console.log(`${parameter}`);
  },
};

console.log(object1.parentKey1);
console.log(object1.parentKey2);
console.log(object1.childKey1);
object1.childMethod("I am Child Method");
