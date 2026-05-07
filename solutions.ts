// Problem 1:
function filterEvenNumbers(arr: number[]): number[] {
  return arr.filter((num) => num % 2 === 0);
}

// Problem 2:
function reverseString(str: string): string {
  return str.split("").reverse().join("");
}

// Problem 3:
type StringOrNumber = string | number;

function checkType(value: StringOrNumber): string {
  if (typeof value === "string") {
    return "String";
  } else {
    return "Number";
  }
}

// Problem 4:
function getProperty<X>(obj: X, key: keyof X): X[keyof X] {
  return obj[key];
}

// Problem 5:
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

interface ReadBook extends Book {
  isRead: boolean;
}

function toggleReadStatus(book: Book): ReadBook {
  return { ...book, isRead: true };
}

// Problem 6:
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

// Problem 7:
function getIntersection(a1: number[], a2: number[]): number[] {
  return a1.filter((num) => a2.includes(num));
}
