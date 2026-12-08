import { describe, it, expect } from "vitest";
import { FEATURED_WORK, PROJECT_MEDIA } from "../featured";
import { PROJECTS } from "../projects";

describe("featured showcase", () => {
  it("highlights four distinct flagship projects that exist in PROJECTS", () => {
    expect(FEATURED_WORK).toHaveLength(4);
    const slugs = FEATURED_WORK.map((f) => f.slug);
    expect(new Set(slugs).size).toBe(4);
    for (const f of FEATURED_WORK) {
      expect(PROJECTS.some((p) => p.slug === f.slug)).toBe(true);
    }
  });

  it("maps verified clean screenshots for Findra, ChatHop, and FloatJet", () => {
    expect(PROJECT_MEDIA.findra.src).toBe("/textures/findra-screen.jpg");
    expect(PROJECT_MEDIA.chathop.src).toBe("/textures/chathop-phone.jpg");
    expect(PROJECT_MEDIA.floatjet.src).toBe("/textures/floatjet-postcard.jpg");
  });
});
