import { describe, expect, it } from "vitest";
import { toRoman } from "../src/romanNumerals";

describe("toRoman", () => {
  it("converts the smallest valid value", () => {
    expect(toRoman(1)).toBe("I");
  });

  it("uses subtractive notation for 4 and 9", () => {
    expect(toRoman(4)).toBe("IV");
    expect(toRoman(9)).toBe("IX");
  });

  it("combines additive and subtractive parts", () => {
    expect(toRoman(14)).toBe("XIV");
    expect(toRoman(40)).toBe("XL");
    expect(toRoman(90)).toBe("XC");
    expect(toRoman(400)).toBe("CD");
    expect(toRoman(900)).toBe("CM");
  });

  it("converts multi-digit values", () => {
    expect(toRoman(2024)).toBe("MMXXIV");
  });

  it("converts the largest valid value", () => {
    expect(toRoman(3999)).toBe("MMMCMXCIX");
  });

  it("rejects values below the valid range", () => {
    expect(() => toRoman(0)).toThrow();
    expect(() => toRoman(-5)).toThrow();
  });

  it("rejects values above the valid range", () => {
    expect(() => toRoman(4000)).toThrow();
  });

  it("rejects non-integer values", () => {
    expect(() => toRoman(3.5)).toThrow();
  });
});
