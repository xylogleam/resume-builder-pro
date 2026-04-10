import { Download, Loader2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useResumeStore } from "../store/resumeStore";
import ResumePreview from "./ResumePreview";

// ── PDF portal renderer ──────────────────────────────────────────────────────
// Renders the CV at true A4 dimensions in #pdf-print-wrapper (a hidden portal
// in index.html). The @media print rules in index.css then show ONLY that
// wrapper and hide everything else, giving a pixel-perfect PDF.

interface PrintPortalProps {
  onReady: () => void;
}

function PrintPortal({ onReady }: PrintPortalProps) {
  const portalTarget = document.getElementById("pdf-print-wrapper");
  const readyCalled = useRef(false);

  useEffect(() => {
    if (readyCalled.current) return;
    readyCalled.current = true;
    // Give React one more tick to flush all DOM writes before printing
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        onReady();
      });
    });
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  if (!portalTarget) return null;

  return createPortal(
    <div style={{ width: "210mm", minHeight: "297mm", background: "#fff" }}>
      <ResumePreview isPrint={true} />
    </div>,
    portalTarget,
  );
}

// ── Core download trigger ────────────────────────────────────────────────────
function triggerPrint(name: string) {
  const prevTitle = document.title;
  const filename = name.trim() ? `${name.trim()} - CV` : "My CV";
  document.title = filename;
  window.print();
  // Restore title after a short delay (print dialog may still be open)
  setTimeout(() => {
    document.title = prevTitle;
  }, 3000);
}

// ── Download CV Button (standalone, used in DownloadPanel + ReviewStep) ──────
export function DownloadButton({
  className = "",
  label = "Download CV",
  size = "default",
}: {
  className?: string;
  label?: string;
  size?: "default" | "lg";
}) {
  const { currentResume } = useResumeStore();
  const [state, setState] = useState<"idle" | "preparing" | "ready">("idle");
  const name = currentResume.personalDetails.name;

  const handlePrint = useCallback(() => {
    triggerPrint(name);
    // After print dialog is dismissed (or saved), go back to idle
    setTimeout(() => setState("idle"), 1500);
  }, [name]);

  const handleClick = () => {
    if (state !== "idle") return;
    setState("preparing");
  };

  const sizeClasses =
    size === "lg"
      ? "px-8 py-4 text-base rounded-xl gap-3"
      : "px-6 py-3 text-sm rounded-lg gap-2";

  return (
    <>
      {/* Render print portal when preparing */}
      {state === "preparing" && <PrintPortal onReady={handlePrint} />}

      <button
        type="button"
        onClick={handleClick}
        disabled={state === "preparing"}
        data-ocid="download-cv-btn"
        className={[
          "inline-flex items-center justify-center font-semibold transition-smooth",
          "bg-red-600 hover:bg-red-700 active:bg-red-800 text-white",
          "shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2",
          sizeClasses,
          className,
        ].join(" ")}
      >
        {state === "preparing" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>Preparing…</span>
          </>
        ) : (
          <>
            <Download className="w-4 h-4 shrink-0" />
            <span>{label}</span>
          </>
        )}
      </button>
    </>
  );
}

// ── DownloadPanel (default export used in sidebar / page) ────────────────────
export default function DownloadPanel() {
  const { currentResume } = useResumeStore();
  const name = currentResume.personalDetails.name;

  return (
    <div className="flex flex-col items-center gap-4 p-5">
      <div className="text-center">
        <h3 className="font-display font-semibold text-foreground text-lg mb-1">
          Download Your CV
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          {name
            ? `Ready to download as "${name.trim()} - CV.pdf"`
            : "Complete your resume details, then click to download."}
        </p>
      </div>

      <DownloadButton size="lg" />

      <p className="text-xs text-muted-foreground text-center max-w-xs">
        Your browser's "Save as PDF" dialog will open. Choose your save
        location. Works on Android, iOS, and Desktop.
      </p>
    </div>
  );
}
