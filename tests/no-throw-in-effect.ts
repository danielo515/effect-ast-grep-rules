import { Data, Effect } from "effect";

class InvalidInput extends Data.TaggedError("InvalidInput")<{ input: string }> {}

// bad: throw inside Effect.gen / Effect.fn bodies
export const bad1 = Effect.gen(function* () {
  throw new InvalidInput({ input: "" });
});
export const bad2 = Effect.fn("validate")(function* (input: string) {
  if (input === "") throw new InvalidInput({ input });
  return input;
});
export const bad3 = Effect.fn(function* (input: string) {
  if (input === "") throw new InvalidInput({ input });
  return input;
});

// good: fail through the typed error channel
export const good1 = Effect.gen(function* () {
  return yield* new InvalidInput({ input: "" });
});

// good: throw outside Effect code
export function good2(input: string) {
  if (input === "") throw new InvalidInput({ input });
  return input;
}
