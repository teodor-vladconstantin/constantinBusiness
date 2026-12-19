import { describe, expect, it } from "vitest";
import { scrub, scrubLines, scrubProject } from "@/lib/seo";

describe("scrub", () => {
  it("drops sentences that name an AI app-builder tool", () => {
    expect(scrub("I wrote the checkout. 7 commits are mine, 9 come from the Lovable tool. It ships in a week.")).toBe("I wrote the checkout. It ships in a week.");
    expect(scrub("Built with v0 and Bolt.new.")).toBe("");
  });
  it("keeps ordinary text and the word cursor in other senses only when no tool is meant", () => {
    expect(scrub("Next.js and Supabase.")).toBe("Next.js and Supabase.");
  });
  it("drops lines in markdown bodies", () => {
    expect(scrubLines("a\nmade in Lovable\nb")).toBe("a\nb");
  });
  it("scrubs nested project text and leaves identity fields alone", () => {
    const p = scrubProject({ name: "AirLife", role: "Owner. Used Replit Agent.", study: { result: ["Fine.", "Cursor wrote it."] } });
    expect(p.role).toBe("Owner.");
    expect(p.study.result).toEqual(["Fine."]);
    expect(p.name).toBe("AirLife");
  });
});
