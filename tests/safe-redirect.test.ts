import { describe, expect, it } from "vitest";
import { safeCallbackPath } from "@/lib/safe-redirect";

describe("safeCallbackPath", () => {
  it("allows same-origin paths", () => {
    expect(safeCallbackPath("/dashboard")).toBe("/dashboard");
    expect(safeCallbackPath("/decisions/abc")).toBe("/decisions/abc");
  });

  it("blocks open redirects", () => {
    expect(safeCallbackPath("//evil.com")).toBe("/dashboard");
    expect(safeCallbackPath("/\\evil")).toBe("/dashboard");
    expect(safeCallbackPath("https://evil.com")).toBe("/dashboard");
    expect(safeCallbackPath(undefined)).toBe("/dashboard");
  });

  it("strips query and hash from path segment", () => {
    expect(safeCallbackPath("/dashboard?next=//evil.com")).toBe("/dashboard");
  });
});
