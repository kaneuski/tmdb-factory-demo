import { describe, expect, it } from "vitest";
import { THEME_INIT_SCRIPT, THEME_STORAGE_KEY } from "./theme";

type Stubs = {
  // What browser storage returns. A function lets a test make storage throw.
  stored?: string | null | (() => string | null);
  // Whether the device prefers dark. `undefined` means no media check exists.
  prefersDark?: boolean;
};

// Runs the real head script text with stubs in place of browser features.
// Returns the value the script set on the <html> tag, or null if it set none.
function runScript({ stored = null, prefersDark }: Stubs): string | null {
  const attributes: Record<string, string> = {};
  const documentStub = {
    documentElement: {
      setAttribute: (name: string, value: string) => {
        attributes[name] = value;
      },
    },
  };
  const localStorageStub = {
    getItem: (key: string) => {
      if (key !== THEME_STORAGE_KEY) return null;
      return typeof stored === "function" ? stored() : stored;
    },
  };
  const windowStub =
    prefersDark === undefined
      ? {}
      : { matchMedia: () => ({ matches: prefersDark }) };

  // The test must run the exact script text, so it needs `new Function`.
  new Function("document", "localStorage", "window", THEME_INIT_SCRIPT)(
    documentStub,
    localStorageStub,
    windowStub,
  );
  return attributes["data-theme"] ?? null;
}

describe("THEME_INIT_SCRIPT", () => {
  it("uses the storage key reel-good-theme", () => {
    expect(THEME_STORAGE_KEY).toBe("reel-good-theme");
  });

  it("saved dark wins when the device prefers light", () => {
    expect(runScript({ stored: "dark", prefersDark: false })).toBe("dark");
  });

  it("saved light wins when the device prefers dark", () => {
    expect(runScript({ stored: "light", prefersDark: true })).toBe("light");
  });

  it("uses dark when nothing is saved and the device prefers dark", () => {
    expect(runScript({ stored: null, prefersDark: true })).toBe("dark");
  });

  it("uses light when nothing is saved and the device prefers light", () => {
    expect(runScript({ stored: null, prefersDark: false })).toBe("light");
  });

  it("ignores a saved value that is not valid and uses the device preference", () => {
    expect(runScript({ stored: "purple", prefersDark: true })).toBe("dark");
    expect(runScript({ stored: "purple", prefersDark: false })).toBe("light");
  });

  it("does not fail when reading storage throws, and uses the device preference", () => {
    const failing = () => {
      throw new Error("storage blocked");
    };
    expect(runScript({ stored: failing, prefersDark: true })).toBe("dark");
    expect(runScript({ stored: failing, prefersDark: false })).toBe("light");
  });

  it("gives light when the device-preference check does not exist", () => {
    expect(runScript({ stored: null, prefersDark: undefined })).toBe("light");
  });
});
