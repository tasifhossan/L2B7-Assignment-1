Object-Oriented Programming helps organize complex systems into manageable structures.

## Inheritance:

Inheritance allows one class to reuse properties and methods from another class.
Example:

```ts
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
}
```

Benefits:

- Reduces duplicated logic
- Increases code reuse
- Creates hierarchical relationships

## Polymorphism

Polymorphism allows different classes to share the same interface but behave differently.
Example:

```ts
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
}

class Teacher extends Person {
  designation: string;

  constructor(name: string, age: number, designation: string) {
    super(name, age);
    this.designation = designation;
  }
}
```

Benefits:

- Flexible architecture
- Interchangeable components
- Easier extensibility

## Abstraction

Abstraction hides unnecessary implementation details and exposes only essential behavior.
Example:

```ts
abstract class Payment {
  abstract pay(amount: number): void;
}
```

Benefits:

- Simplifies complex systems
- Separates “what” from “how”
- Improves maintainability

## Encapsulation

Encapsulation protects internal state by restricting direct access.
Example:

```ts
class BankAccount {
  private balance = 0;

  deposit(amount: number) {
    this.balance += amount;
  }

  getBalance() {
    return this.balance;
  }
}
```

Benefits:

- Prevents accidental modification
- Improves security
- Keeps data consistent
- Reduces debugging issues

Together, these principles help:

- Organize large codebases
- Reduce duplication
- Improve scalability
- Increase maintainability
- Isolate complexity
- Make teamwork easier
