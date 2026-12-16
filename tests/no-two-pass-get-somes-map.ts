import { Array as Arr, Option, pipe, type Pipeable } from "effect";

declare const items: ReadonlyArray<{ label: string; detail: Option.Option<string> }>;
const toOption = (x: { label: string; detail: Option.Option<string> }) =>
  Option.map(x.detail, (t) => `${x.label}: ${t}`);

// bad: map to Options, then a second pass to drop the Nones
export const bad1 = Arr.getSomes(items.map(toOption));
export const bad2 = Arr.getSomes(Arr.map(items, toOption));
export const bad3 = pipe(items, Arr.map(toOption), Arr.getSomes);
declare const pipeableItems: typeof items & Pipeable.Pipeable;
export const bad4 = pipeableItems.pipe(Arr.map(toOption), Arr.getSomes);

// good: a single pass
export const good1 = Arr.flatMap(items, (x) => Option.toArray(toOption(x)));

// good: getSomes over an array that already holds Options
declare const options: ReadonlyArray<Option.Option<string>>;
export const good2 = Arr.getSomes(options);
