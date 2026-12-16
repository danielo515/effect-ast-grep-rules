// Named *.test.ts: the rule only applies to test files.
import { Data, Result } from "effect";
import { expect, it } from "vitest";

class TransientProviderError extends Data.TaggedError("TransientProviderError")<{ errorType: string }> {}
declare const result: Result.Result<number, TransientProviderError>;

it("bad", () => {
  // bad: boolean guard asserted, then branched on
  expect(Result.isFailure(result)).toBe(true);
  if (Result.isFailure(result)) {
    expect(result.failure.errorType).toBe("empty_stream");
  }
  // bad: the success-side guard
  expect(Result.isSuccess(result)).toBeFalsy();
});

it("good", () => {
  // good: one deep comparison on the whole Result
  expect(result).toEqual(Result.fail(new TransientProviderError({ errorType: "empty_stream" })));
});
