import { afterEach, describe, expect, it, vi } from "vitest";
import { pageLoaders, preloadPage } from "./pageLoaders";

describe("preloadPage", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("has a loader for every lazy route", () => {
    expect(Object.keys(pageLoaders).sort()).toEqual([
      "academic-net",
      "ai-gallery",
      "cv",
      "publications",
      "teaching",
    ]);
  });

  it("loads the chunk for a path under the base", async () => {
    vi.stubEnv("BASE_URL", "/PersonalWebsite/");
    await expect(preloadPage("/PersonalWebsite/cv/")).resolves.toHaveProperty(
      "default"
    );
  });

  it("resolves for the home page and unknown paths without loading anything", async () => {
    vi.stubEnv("BASE_URL", "/PersonalWebsite/");
    await expect(preloadPage("/PersonalWebsite/")).resolves.toBeUndefined();
    await expect(preloadPage("/PersonalWebsite/nope")).resolves.toBeUndefined();
  });
});
