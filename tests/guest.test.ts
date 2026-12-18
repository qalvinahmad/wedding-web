import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { guestNameFromSlug } from "../lib/guest.ts";

describe("guestNameFromSlug", () => {
  it("turns plus signs into spaces", () => {
    assert.equal(guestNameFromSlug("Budi+Santoso"), "Budi Santoso");
    // Next.js passes params percent-encoded, so `+` usually arrives as `%2B`.
    assert.equal(guestNameFromSlug("Budi%2BSantoso"), "Budi Santoso");
  });

  it("decodes percent-encoded names", () => {
    assert.equal(guestNameFromSlug("Budi%20Santoso"), "Budi Santoso");
    assert.equal(guestNameFromSlug("Bapak%20%26%20Ibu%20Joko"), "Bapak & Ibu Joko");
  });

  it("does not throw on malformed percent-encoding", () => {
    assert.equal(guestNameFromSlug("100%"), "100%");
    assert.equal(guestNameFromSlug("Ani%E0%A4%A+Putri"), "Ani%E0%A4%A Putri");
  });

  it("collapses whitespace and trims", () => {
    assert.equal(guestNameFromSlug("++Siti+++Aminah++"), "Siti Aminah");
  });

  it("caps very long names", () => {
    assert.equal(guestNameFromSlug("a".repeat(500)).length, 80);
  });

  it("returns an empty string for an empty segment", () => {
    assert.equal(guestNameFromSlug(""), "");
  });
});
