import { Effect } from "effect";

declare const someEffect: Effect.Effect<number>;

// bad: running an Effect inside Effect code
export const bad1 = Effect.gen(function* () {
  const n = yield* Effect.promise(() => Effect.runPromise(someEffect));
  return n + Effect.runSync(someEffect);
});
export const bad2 = Effect.fn("work")(function* () {
  Effect.runFork(someEffect);
});
export const bad3 = Effect.fn(function* () {
  return yield* Effect.promise(() => Effect.runPromiseExit(someEffect));
});

// good: compose with yield*
export const good = Effect.gen(function* () {
  return (yield* someEffect) + 1;
});
