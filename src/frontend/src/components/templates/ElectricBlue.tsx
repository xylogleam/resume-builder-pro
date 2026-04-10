import { AllSections, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

const electric = "#2563eb";

export default function ElectricBlue({ data, isPrint = false }: TemplateProps) {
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
          background: "linear-gradient(135deg, #1d4ed8 0%, #60a5fa 100%)",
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
                border: "3px solid rgba(255,255,255,0.6)",
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                border: "3px solid rgba(255,255,255,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#fff",
                flexShrink: 0,
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <h1
              style={{
                color: "#fff",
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
                color: "rgba(220,235,255,0.9)",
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
            accent: electric,
            secondaryText: "#3b82f6",
            bodyText: "#0c1a2e",
          }}
        />
      </div>
    </div>
  );
}
