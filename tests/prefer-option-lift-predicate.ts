import { Option, pipe } from "effect";

declare const filename: string;

// bad: wrap in some, then filter immediately
export const bad1 = pipe(Option.some(filename), Option.filter((name) => name.includes(".")));
export const bad2 = Option.some(filename).pipe(Option.filter((name) => name.includes(".")));
export const bad3 = Option.filter(Option.some(filename), (name) => name.includes("."));

// bad: more steps after the filter
export const bad4 = pipe(Option.some(filename), Option.filter((name) => name.includes(".")), Option.map((name) => name.length));

// good
export const good1 = pipe(filename, Option.liftPredicate((name: string) => name.includes(".")));
export const good2 = Option.liftPredicate((name: string) => name.includes("."))(filename);

// good: filtering an Option that was not just built with some
declare const maybeName: Option.Option<string>;
export const good3 = Option.filter(maybeName, (name) => name.includes("."));
