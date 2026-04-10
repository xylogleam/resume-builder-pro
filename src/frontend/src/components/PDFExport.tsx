// Download functionality has been removed from this application.
// buildResumeFilename is kept for backward compatibility with SavedResumePreviewModal.

export function buildResumeFilename(name: string): string {
  const trimmed = name.trim() || "Resume";
  const parts = trimmed.split(/\s+/);
  return parts.length > 1
    ? `${parts[0]}_${parts[parts.length - 1]}_Resume`
    : `${parts[0]}_Resume`;
}

export default function PDFExport() {
  return null;
}
