import { AllSections, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

const green = "#16a34a";

export default function GreenMinimal({ data, isPrint = false }: TemplateProps) {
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
        style={{ borderBottom: "3px solid #16a34a", padding: "20px 24px 14px" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #16a34a",
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: "68px",
                height: "68px",
                borderRadius: "50%",
                background: "#dcfce7",
                border: "3px solid #16a34a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#16a34a",
                flexShrink: 0,
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <h1
              style={{
                color: "#111827",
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
                color: "#6b7280",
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
          cfg={{ accent: green, secondaryText: "#4b7c5e", bodyText: "#111827" }}
        />
      </div>
    </div>
  );
}
