import { Combiner, Option } from "effect";

declare const mainText: Option.Option<string>;
declare const bracketedNote: Option.Option<string>;

// bad: Option.match nested inside another Option.match
export const bad = Option.match(mainText, {
  onNone: () => bracketedNote,
  onSome: (text) =>
    Option.some(
      Option.match(bracketedNote, {
        onNone: () => text,
        onSome: (note) => `${text} (${note})`,
      }),
    ),
});

// good: combine the Options with a reducer
const joinTextWithBracketedNote = Option.makeReducer(
  Combiner.make<string>((text, note) => `${text} (${note})`),
).combine;
export const good1 = joinTextWithBracketedNote(mainText, bracketedNote);

// good: both must be Some
export const good2 = Option.zipWith(mainText, bracketedNote, (text, note) => `${text} (${note})`);

// good: a single, non-nested match
export const good3 = Option.match(mainText, { onNone: () => "", onSome: (text) => text });

// good: a match inside a separately declared function is its own unit
export const good4 = Option.match(mainText, {
  onNone: () => "",
  onSome: (text) => {
    function describeNote() {
      return Option.match(bracketedNote, { onNone: () => "", onSome: (note) => note });
    }
    return `${text}${describeNote()}`;
  },
});
