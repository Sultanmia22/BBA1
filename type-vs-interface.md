# Type Aliases vs. Interfaces in TypeScript: Core Differences and When to Choose Each

In TypeScript, both `type` aliases and `interface` declarations define custom shapes for data. While they often work interchangeably for object types, key structural differences dictate when to use one over the other.

### Core Differences

Interfaces are strictly designed to describe object shapes and class contracts. A standout feature of `interface` is **declaration merging**, where multiple declarations with the same name automatically combine into one.

```typescript
interface User {
  id: number;
}
interface User {
  name: string;
}
// Merged result: { id: number; name: string }
```

Conversely, `type` aliases are much more flexible. They can name primitives, union types, intersections, tuples, and mapped types—capabilities that interfaces lack. However, a `type` cannot be reopened to add new properties after creation.

```typescript
type Status = "pending" | "approved" | "rejected";
type Coordinates = [number, number];
```

### When to Choose Each

Use `interface` when defining public APIs, library contracts, or object-oriented structures where consumers might need to extend or merge your definitions. Interfaces also tend to offer slightly better compiler performance and clearer error messages on large object hierarchies.

Choose `type` when you need unions, tuples, or advanced type transformations. Many modern TypeScript teams default to `type` for React component props and general application data models to keep syntax uniform across all type definitions.

### Conclusion

Ultimately, use `interface` for extensible object contracts and `type` for unions, primitives, and complex compositions. Staying consistent within your codebase matters most.