//problem 1
function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}

// console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

//problem 2

function reverseString(name: string): string {
  return name.split("").reverse().join("");
}

// console.log(reverseString("typescript"));

//problem 3
type StringOrNumber = string | number;

function checkType(val: StringOrNumber): string {
  if (typeof val === "string") {
    return "String";
  } else {
    return "Number";
  }
}

// console.log(checkType("Hello"));

//problem 4
const getProperty = <T, K extends keyof T>(user: T, key: K) => user[key];

// const user = { id: 1, name: "John Doe", age: 21 };
// console.log(getProperty(user, "name"));

//problem 5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (book: Book): Book & { isRead: boolean } => ({
  ...book,
  isRead: true,
});

// Sample Input:
// const myBook = {
//   title: "TypeScript Guide",
//   author: "Jane Doe",
//   publishedYear: 2024,
// };
// console.log(toggleReadStatus(myBook));

// problem 6
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

// Sample Input:
// const student = new Student("Alice", 20, "A");
// console.log(student.getDetails());

// problem 7
const getIntersection = (arr1: number[], arr2: number[]): number[] =>
  arr1.filter((num) => arr2.includes(num));

//console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
// node ./src/solutions.ts
