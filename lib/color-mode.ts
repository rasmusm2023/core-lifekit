export const COLOR_MODE_STORAGE_KEY = "lifekit-color-mode";

export type StoredColorMode = "day" | "night";

export function readStoredColorMode(): StoredColorMode | null {
  try {
    const value = localStorage.getItem(COLOR_MODE_STORAGE_KEY);
    if (value === "day" || value === "night") {
      return value;
    }
  } catch {
    // localStorage may be unavailable
  }

  return null;
}

export function writeStoredColorMode(colorMode: StoredColorMode) {
  try {
    localStorage.setItem(COLOR_MODE_STORAGE_KEY, colorMode);
  } catch {
    // localStorage may be unavailable
  }
}
