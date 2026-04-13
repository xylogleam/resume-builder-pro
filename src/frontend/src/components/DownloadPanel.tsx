import { Download, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useResumeStore } from "../store/resumeStore";
import { downloadCVAsPDF } from "./DownloadEngine";

// ── Download CV Button (standalone, used in nav + Step 13) ───────────────────
export function DownloadButton({
  className = "",
  label = "Download CV",
  size = "default",
}: {
  className?: string;
  label?: string;
  size?: "default" | "lg";
}) {
  const { currentResume, selectedTemplate } = useResumeStore();
  const [state, setState] = useState<"idle" | "generating">("idle");

  const handleClick = async () => {
    if (state !== "idle") return;
    setState("generating");
    try {
      await downloadCVAsPDF(currentResume, selectedTemplate);
    } catch (err) {
      console.error("PDF generation failed:", err);
      toast.error("Could not generate PDF. Please try again.");
    } finally {
      setState("idle");
    }
  };

  const sizeClasses =
    size === "lg"
      ? "px-8 py-4 text-base rounded-xl gap-3"
      : "px-6 py-3 text-sm rounded-lg gap-2";

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={state === "generating"}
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
      {state === "generating" ? (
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
  );
}

// ── DownloadPanel (default export used in sidebar / page) ────────────────────
export default function DownloadPanel() {
  const { currentResume, selectedTemplate } = useResumeStore();
  const name = currentResume.personalDetails.name;

  return (
    <div className="flex flex-col items-center gap-4 p-5">
      <div className="text-center">
        <h3 className="font-display font-semibold text-foreground text-lg mb-1">
          Download Your CV
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          {name
            ? `Ready to download as "${name.trim()}_CV.pdf"`
            : "Complete your resume details, then click to download."}
        </p>
        {selectedTemplate && selectedTemplate !== "classic" && (
          <p className="text-xs text-primary mt-1 font-medium">
            Template: {selectedTemplate.replace(/_/g, " ")}
          </p>
        )}
      </div>

      <DownloadButton size="lg" />

      <p className="text-xs text-muted-foreground text-center max-w-xs">
        Generates a pixel-perfect PDF matching your selected template —
        including all colors, layouts, and design. Works on Android, iOS &amp;
        Desktop.
      </p>
    </div>
  );
}
