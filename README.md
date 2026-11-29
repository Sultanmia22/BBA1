# Assignment: Problem Solving with TypeScript & OOP (B8A1)

This repository contains my solutions for the TypeScript assignment covering core
concepts from Modules 1–3: basic types, optional/default/rest parameters, readonly
tuples, interfaces, type narrowing, generics, Promises, and Object-Oriented Programming.

## Problem Solving (50 Marks)

All coding solutions are implemented in a single file: [solutions.ts](./solutions.ts).

1. `multiplyValue` — optional parameter with a default multiplier of 2 (handles 0 correctly).
2. `processInput` — union type (`string | number | boolean`) with `typeof` type narrowing.
3. `formatCoordinate` — readonly tuple `[latitude, longitude, locationName]` formatting.
4. `concatenateArrays` — generic rest-parameter array concatenation.
5. `Course` interface + `getPopularCourses` — filtering published courses by student count.
6. `pluckValues` — generic `keyof` property extraction.
7. `Employee` / `Manager` — OOP with `protected` and `private` access modifiers.
8. `validateAgeAsync` — `Promise<string>` using `setTimeout` and `Error` rejection.

## Blog Task (10 Marks)

- [Type Aliases vs. Interfaces](./type-vs-interface.md)
- [any, unknown, and never](./any-unknown-never.md)
