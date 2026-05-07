Generics allow functions, classes, and components to work with multiple data types dynamically by using type placeholders while preserving type safety.

```ts
//without generics
function identity(value: string): string {
  return value;
}

const name = identity("Tasif"); //works
const age = identity(21); //fail
```

If I want to use same function or class with different dataype, then i have to write separate functions or classes for each datatype. But with generics I can use different datatype dynamically.

To use it, we a type placeholder (like T) when writing the function or class.
When using it, the type is specified automatically or explicitly.
The compiler then ensures all operations match that type, preventing errors.

For example:

```ts
function identity<T>(value: T): T {
  return value;
}
const name = identity<string>("Tasif"); // T = string
const age = identity<number>(21); //  T = number
```
