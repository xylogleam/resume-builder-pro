import { AllSections, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

const graphite = "#374151";

export default function GraphiteModern({
  data,
  isPrint = false,
}: TemplateProps) {
  const { personalDetails, profilePictureUrl } = data;
  const base = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";
  return (
    <div
      className={`${base} bg-white w-full`}
      style={{
        fontFamily: "system-ui, sans-serif",
        minHeight: "297mm",
        boxSizing: "border-box",
      }}
    >
      <header
        style={{
          background: "linear-gradient(135deg, #111827 0%, #4b5563 100%)",
          padding: "20px 24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(255,255,255,0.4)",
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                border: "3px solid rgba(255,255,255,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#d1d5db",
                flexShrink: 0,
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <h1
              style={{
                color: "#f9fafb",
                fontSize: "22px",
                fontWeight: 700,
                margin: 0,
                ...wrapStyle,
              }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "2px 8px",
                marginTop: "4px",
                color: "#d1d5db",
                fontSize: "8.5px",
              }}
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
      <div style={{ padding: "20px 24px" }}>
        <AllSections
          data={data}
          cfg={{
            accent: graphite,
            secondaryText: "#6b7280",
            bodyText: "#111827",
          }}
        />
      </div>
    </div>
  );
}
