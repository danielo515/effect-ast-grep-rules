import { Option, pipe } from "effect";

declare const opt: Option.Option<{ prop?: string | null }>;
declare const raw: Option.Option<string | null>;

// bad: flatMap + fromNullishOr
export const bad1 = Option.flatMap(opt, (x) => Option.fromNullishOr(x.prop));
export const bad2 = pipe(opt, Option.flatMap((x) => Option.fromNullishOr(x.prop)));
export const bad3 = Option.flatMap(raw, Option.fromNullishOr);
export const bad4 = pipe(raw, Option.flatMap(Option.fromNullishOr));

// good: one step
export const good1 = Option.flatMapNullishOr(opt, (x) => x.prop);
export const good2 = pipe(opt, Option.flatMapNullishOr((x) => x.prop));

// good: the callback does more than wrap a nullish value
export const good3 = Option.flatMap(opt, (x) => (x.prop ? Option.some(x.prop.length) : Option.none()));
