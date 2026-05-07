In TypeScript, any is labeled a "type safety hole" because it disable type cchecking completely. If a variable is defined as any, TypeScript stops verifying what operations are valid on it. So, errors move from compile-time to runtime.

```ts
let value: any = "Hello";

value.toFixed(2);
```

Here, `toFixed()` only works on number, but TypeScript allows it because value is defined as type any.This is why any is labeled as "type safety hole".

Unknown is the safer choice for handling unpredictable data because TypeScript forces us to verify the type before using it.

```ts
let value: unknown = "Hello";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
```

Here, I cannot directly use methods on unknown until I confirm its type.

Type narrowing means reducing a broad type into a more specific type using checks like typeof, instanceof, in and other custom type guards.

```ts
function print(value: string | number) {
  if (typeof value === "string") {
    console.log(value.toUpperCase()); // here, type is narrowed to string
  } else {
    console.log(value.toFixed(2)); //  here, type is narrowed to number
  }
}
```
