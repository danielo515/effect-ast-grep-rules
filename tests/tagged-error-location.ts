import { Effect, Schema } from "effect";

class UserNotFoundError extends Schema.TaggedError<UserNotFoundError>()("UserNotFoundError", {
  userId: Schema.String,
}) {}

// bad: plain errors inside Effect code
export const bad1 = Effect.gen(function* () {
  return yield* Effect.fail(new Error("user not found"));
});
export const bad2 = Effect.fn("load")(function* (id: string) {
  return yield* Effect.fail(new TypeError(`bad id ${id}`));
});
export const bad3 = Effect.try({ try: () => JSON.parse("{}"), catch: () => new RangeError("bad json") });

// good: a tagged error
export const good1 = Effect.fn("load")(function* (userId: string) {
  return yield* Effect.fail(new UserNotFoundError({ userId }));
});

// good: not Effect code
export const good2 = () => new Error("plain");
