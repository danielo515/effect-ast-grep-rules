import { Data, Effect } from "effect";

class Boom extends Data.TaggedError("Boom")<{}> {}
declare const effect: Effect.Effect<number, Boom>;

// bad: recovers without logging
export const bad1 = Effect.catch(effect, (e) => Effect.succeed(0));
export const bad2 = effect.pipe(Effect.catch((e) => Effect.succeed(0)));
export const bad3 = effect.pipe(
  Effect.catch((e) => {
    return Effect.succeed(0);
  }),
);

// good: logs before recovering
export const good1 = Effect.catch(effect, (e) =>
  Effect.logError("Operation failed, using fallback", e).pipe(Effect.map(() => 0)),
);
export const good2 = effect.pipe(
  Effect.catch((e) => Effect.logWarning("falling back", e).pipe(Effect.as(0))),
);
