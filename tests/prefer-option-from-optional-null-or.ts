import { Option, Schema, SchemaGetter, SchemaTransformation } from "effect";

const Item = Schema.Struct({ id: Schema.String });
type Item = typeof Item.Type;

// bad: optional(NullOr(...)) unwrapped by hand in decodeTo
export const bad1 = Schema.optional(Schema.NullOr(Schema.Array(Item))).pipe(
  Schema.decodeTo(Schema.Array(Schema.toType(Item)), {
    decode: SchemaGetter.transformOptional((o) => Option.some(Option.getOrElse(Option.flatMapNullishOr(o, (x) => x), (): ReadonlyArray<Item> => []))),
    encode: SchemaGetter.transformOptional((o) => o),
  }),
);

// bad: same, with an annotation first
export const bad2 = Schema.optional(Schema.NullOr(Schema.Array(Item)))
  .annotate({ description: "items" })
  .pipe(
    Schema.decodeTo(Schema.Array(Schema.toType(Item)), {
      decode: SchemaGetter.transformOptional((o) => Option.some(Option.getOrElse(Option.flatMapNullishOr(o, (x) => x), (): ReadonlyArray<Item> => []))),
      encode: SchemaGetter.transformOptional((o) => o),
    }),
  );

// bad: single line, no trailing comma, other steps around decodeTo
const unwrap = {
  decode: SchemaGetter.transformOptional((o: Option.Option<ReadonlyArray<Item> | null | undefined>) => Option.some(Option.getOrElse(Option.flatMapNullishOr(o, (x) => x), (): ReadonlyArray<Item> => []))),
  encode: SchemaGetter.transformOptional((o: Option.Option<ReadonlyArray<Item>>) => o),
};
export const bad3 = Schema.optional(Schema.NullOr(Schema.Array(Item))).pipe(Schema.annotateKey({ description: "items" }), Schema.decodeTo(Schema.Array(Schema.toType(Item)), unwrap));

// good: OptionFromOptionalNullOr folds missing / undefined / null into Option
export const good1 = Schema.OptionFromOptionalNullOr(Schema.Array(Item)).pipe(
  Schema.annotateEncoded({ description: "items" }),
  Schema.decodeTo(
    Schema.Array(Schema.toType(Item)),
    SchemaTransformation.transform({
      decode: Option.getOrElse((): ReadonlyArray<Item> => []),
      encode: Option.some,
    }),
  ),
);

// good: optional(NullOr(...)) without a decodeTo is fine
export const good2 = Schema.optional(Schema.NullOr(Schema.String));
