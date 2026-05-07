# `any` vs `unknown` in TypeScript: Why One Breaks Type Safety and the Other Protects It

## Introduction

TypeScript’s main goal is simple: **catch mistakes before your code runs**.

By adding static typing to JavaScript, TypeScript helps developers write safe, manageable and predictable applications. But all types are not equally safe.

Two types often confuse beginners and even intermediate developers: `any` and `unknown`.

At first, they seem similar because both can hold values of any type. However, their behavior is different.

- `any` disables the type checking entirely.
- `unknown` keeps flexibility while forcing safety checks.

This is why `any` is often called a **type safety hole**.

---

## Why `any` Is Called a "Type Safety Hole"

The `any` type tells TypeScript:

> "Trust me. I know what I am doing."

And TypeScript responds by turning off type checking for that value.

## Example: Using `any`

````ts
let value: any = "Hello TypeScript";

console.log(value.toUpperCase()); // Works
console.log(value.toFixed(2));    // No TypeScript error shows but will crash at runtime

TypeScript allows both operations because `value` is `any`.

But at runtime:

```bash
TypeError: value.toFixed is not a function
````

Why?

Because `toFixed()` only exists on numbers but `value` is a string.

This is exactly why `any` is dangerous:

- No autocomplete reliability
- No compile-time validation
- No protection from invalid method calls

We lose the entire benefit of TypeScript.

---

## How `any` Propagates Unsafe Behavior

A more dangerous issue is that `any` spreads.

## Example

```ts
let userData: any = fetchUser();

let username: string = userData.name;
let age: number = userData.age;
```

Even if:

```ts
userData = {
  name: 42,
  age: "twenty",
};
```

TypeScript will still not complain.

Now the supposedly safe variables contain invalid values.

This means a single `any` can silently contaminate an entire codebase.

That’s why developers call it a **type safety hole**.

---

## Why `unknown` Is Safer

Like `any`, `unknown` can also store any value.

But unlike `any`, TypeScript does **not** let us use the value directly.

We must first prove that what type it is.

## Example: Using `unknown`

```ts
let value: unknown = "Hello TypeScript";

console.log(value.toUpperCase());
```

TypeScript throws an error:

```ts
Object is of type 'unknown'
```

This may feel restrictive but it is intentional.

TypeScript is saying:

> "I know this could be anything. Verify it first."

This forces safer code.

---

## Type Narrowing: Making `unknown` Usable

Since `unknown` cannot be used directly so we must narrow it into a specific type.

This process is called **type narrowing**.

Type narrowing means:

> Reducing a broad or big type into a more specific type through checks.

---

## Narrowing with `typeof`

```ts
let val: unknown = "Hello TypeScript";

if (typeof val === "string") {
  console.log(val.toUpperCase());
}
```

Inside the `if` block:

- TypeScript now knows `val` is a string
- String methods become available safely

This is narrowing in action.

---

## Narrowing Numbers

```ts
let input: unknown = 100;

if (typeof input === "number") {
  console.log(input * 2);
}
```

Output:

```bash
200
```

This becomes Safe and predictable.

---

## When Should Use `any`?

Almost never.

Acceptable rare cases:

- Temporary migration from JavaScript
- Third-party libraries with broken typings
- Quick prototyping (short-lived)

Even then keep usage separate.

Bad:

```ts
let data: any;
```

Better:

```ts
let data: unknown;
```

---

## Conclusion

`any` is called a **type safety hole** because it disables TypeScript’s protection system.

Once used then it allows invalid operations, unsafe assignments and hidden runtime bugs.

`unknown` on the other hand, offers the same flexibility without sacrificing safety.

It forces developers to validate data before using it which makes code more robust and predictable.

The rule is very simple:

> If data is uncertain then we should use `unknown`.
>
> If we use `any` that means we are opting out of TypeScript.

And if we are opting out too often then it is just like writing JavaScript with extra steps.
