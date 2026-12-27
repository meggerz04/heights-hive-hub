import { describe, expect, it } from "vitest";
import { heightsWinners2026 } from "@/data/heightsWinners2026";

describe("2026 Heights award winners", () => {
  it("marks the owner's three future storefronts as coming soon", () => {
    expect(heightsWinners2026.filter((winner) => winner.comingSoon).map((winner) => winner.name)).toEqual([
      "Between Two Slices", "Madame Meats", "Baking Mama",
    ]);
    expect(heightsWinners2026.filter((winner) => !winner.comingSoon)).toHaveLength(28);
  });

  it("distinguishes Baking Mama's Best of Hoboken award", () => {
    expect(heightsWinners2026.filter((winner) => winner.hobokenWinner).map((winner) => winner.name)).toEqual(["Baking Mama"]);
  });
});