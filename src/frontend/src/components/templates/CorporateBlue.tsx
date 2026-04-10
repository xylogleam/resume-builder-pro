import { AllSections, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

export default function CorporateBlue({
  data,
  isPrint = false,
}: TemplateProps) {
  const { personalDetails, profilePictureUrl } = data;
  const base = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";
  const accent = "#1a56db";

  return (
    <div
      className={`${base} w-full bg-white`}
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "297mm",
        boxSizing: "border-box",
      }}
    >
      {/* Header */}
      <header className="p-5 pb-4" style={{ background: accent }}>
        <div className="flex items-center gap-4">
          {profilePictureUrl && (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover border-2 border-white/40 flex-shrink-0"
            />
          )}
          <div style={{ minWidth: 0 }}>
            <h1 className="text-xl font-bold text-white" style={wrapStyle}>
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-blue-100"
              style={{ fontSize: "8.5px" }}
            >
              {personalDetails.email && <span>{personalDetails.email}</span>}
              {personalDetails.phone && <span>· {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>· {personalDetails.nationality}</span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="p-5 pt-4">
        <AllSections
          data={data}
          cfg={{
            accent,
            secondaryText: "#6b7280",
            bodyText: "#1e2d3d",
          }}
        />
      </div>
    </div>
  );
}
