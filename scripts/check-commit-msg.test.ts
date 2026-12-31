import { describe, expect, it } from "vitest";

import { commitMessageErrors } from "./check-commit-msg.ts";

describe("commitMessageErrors", () => {
  it.each(["feat: add the writing loop", "fix(costs)!: block at the limit", "Merge branch 'main'"])(
    "accepts %s",
    (message) => {
      expect(commitMessageErrors(message)).toStrictEqual([]);
    },
  );

  it.each([
    "add the writing loop",
    "feat: end with a period.",
    `feat: ${"x".repeat(80)}`,
    "feat: add\n\nCo-Authored-By: a <a@b.c>",
  ])("refuses %s", (message) => {
    expect(commitMessageErrors(message)).toHaveLength(1);
  });
});
