export * from "./test"

// Causes "called `Option::unwrap()` on a `None` value" because the imported
// component uses `next/dynamic`
export * from "./test-with-import"