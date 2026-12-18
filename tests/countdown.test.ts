import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getTimeLeft } from "../lib/countdown.ts";

describe("getTimeLeft", () => {
  const target = new Date("2025-07-27T00:00:00+07:00");

  it("splits the remaining time into units", () => {
    const now = target.getTime() - (2 * 86_400_000 + 3 * 3_600_000 + 4 * 60_000 + 5_000);
    assert.deepEqual(getTimeLeft(target, now), { days: 2, hours: 3, minutes: 4, seconds: 5, done: false });
  });

  it("rounds partial seconds down", () => {
    assert.equal(getTimeLeft(target, target.getTime() - 1_999).seconds, 1);
  });

  it("returns zeros and done once the date has passed", () => {
    const zero = { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
    assert.deepEqual(getTimeLeft(target, target.getTime()), zero);
    assert.deepEqual(getTimeLeft(target, target.getTime() + 86_400_000), zero);
  });
});
