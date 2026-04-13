/**
 * DownloadEngine.ts
 * Template-aware PDF export using window.print() on a React portal.
 *
 * Strategy:
 *   1. Render the user's selected template into #pdf-print-wrapper via ReactDOM.
 *   2. Print media CSS hides everything else and shows only that wrapper.
 *   3. window.print() opens the native Save-as-PDF dialog — zero libraries.
 *   4. Works on every device: Android Chrome, iOS Safari, Desktop browsers.
 *   5. PDF always matches the on-screen template 100% — no hardcoded colors.
 */

import { createElement } from "react";
import { type Root, createRoot } from "react-dom/client";
import type { ResumeData, TemplateId } from "../types/resume";
import TemplateClassic from "./TemplateClassic";
import { templateRegistry } from "./templateRegistry";

// Module-level root so we can unmount cleanly between calls
let _printRoot: Root | null = null;

function getWrapper(): HTMLElement | null {
  return document.getElementById("pdf-print-wrapper");
}

/** Render the selected template into the print portal and wait for images */
async function renderAndWait(
  resumeData: ResumeData,
  templateId: TemplateId,
): Promise<void> {
  const wrapper = getWrapper();
  if (!wrapper) {
    throw new Error("#pdf-print-wrapper not found in DOM");
  }

  // Unmount previous render if any
  if (_printRoot) {
    _printRoot.unmount();
    _printRoot = null;
  }

  // Pick the correct template component
  const TemplateComponent = templateRegistry[templateId] ?? TemplateClassic;

  // Render with isPrint=true
  _printRoot = createRoot(wrapper);
  _printRoot.render(
    createElement(TemplateComponent, { data: resumeData, isPrint: true }),
  );

  // Wait one tick for React to flush to DOM
  await new Promise<void>((resolve) => setTimeout(resolve, 0));

  // Wait for fonts to load (prevents character-spacing glitches)
  await document.fonts.ready;

  // Wait for all images in the wrapper to finish loading
  const images = Array.from(wrapper.querySelectorAll("img"));
  if (images.length > 0) {
    await Promise.allSettled(
      images.map(
        (img) =>
          new Promise<void>((resolve) => {
            if (img.complete) {
              resolve();
            } else {
              img.addEventListener("load", () => resolve(), { once: true });
              img.addEventListener("error", () => resolve(), { once: true });
            }
          }),
      ),
    );
  }

  // Extra buffer so layout is fully settled before printing
  await new Promise<void>((resolve) => setTimeout(resolve, 300));
}

/** Convenience: trigger PDF download for the selected template */
export async function downloadCVAsPDF(
  resumeData: ResumeData,
  templateId: TemplateId = "classic",
): Promise<void> {
  // 1. Render template into print portal
  await renderAndWait(resumeData, templateId);

  // 2. Set document title so the browser uses it as the suggested filename
  const rawName = (resumeData.personalDetails?.name ?? "").trim();
  const safeName = rawName
    ? rawName.replace(/\s+/g, "_").replace(/[^a-zA-Z0-9_]/g, "")
    : "My";
  const originalTitle = document.title;
  document.title = `${safeName}_CV`;

  // 3. Print — browser Save as PDF dialog handles the rest
  window.print();

  // 4. Restore title after a short delay (print dialog is async)
  setTimeout(() => {
    document.title = originalTitle;
    // Clean up the portal after print
    if (_printRoot) {
      _printRoot.unmount();
      _printRoot = null;
    }
  }, 2000);
}
