import { Option, pipe, String as Str } from "effect";

declare const text: string;
const REGEX = /\d+/;

// bad: nullable regex results wrapped by hand
export const bad1 = Option.fromNullishOr(REGEX.exec(text));
export const bad2 = Option.fromNullishOr(text.match(REGEX));

// good
export const good1 = pipe(text, Str.search(REGEX));
export const good2 = pipe(text, Str.match(REGEX));
