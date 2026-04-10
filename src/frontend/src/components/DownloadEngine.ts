// Download functionality has been removed from this application.
// This file is kept as a stub to avoid breaking any lingering imports.

export const FONT_SIZES: { label: string; value: number }[] = [];
export const FONT_STYLES: { label: string; value: string; family: string }[] =
  [];

export function getFontFamily(_styleValue: string): string {
  return "General Sans, sans-serif";
}

export function getResumeName(_details: { name?: string }): string {
  return "Resume";
}

export function downloadAsPDF(
  _name: string,
  _fontFamily: string,
  _fontSize: number,
): void {
  // removed
}

export async function downloadAsPNG(_name: string): Promise<void> {
  // removed
}

export async function downloadAsHTML(
  _name: string,
  _fontFamily: string,
  _fontSize: number,
): Promise<void> {
  // removed
}

export async function downloadAsDOCX(
  _name: string,
  _data: unknown,
): Promise<void> {
  // removed
}

export async function saveToGoogleDrive(
  _name: string,
  _fontFamily: string,
  _fontSize: number,
): Promise<{ method: string }> {
  return { method: "none" };
}
