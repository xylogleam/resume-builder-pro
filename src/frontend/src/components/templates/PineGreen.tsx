import { AllSections, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

const pine = "#166534";

export default function PineGreen({ data, isPrint = false }: TemplateProps) {
  const { personalDetails, profilePictureUrl } = data;
  const base = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";
  return (
    <div
      className={`${base} bg-white w-full`}
      style={{
        fontFamily: "Georgia, serif",
        minHeight: "297mm",
        boxSizing: "border-box",
      }}
    >
      <header
        style={{
          background: "linear-gradient(135deg, #052e16 0%, #166534 100%)",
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
                border: "3px solid rgba(134,239,172,0.6)",
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "rgba(134,239,172,0.2)",
                border: "3px solid rgba(134,239,172,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 700,
                color: "#86efac",
                flexShrink: 0,
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <h1
              style={{
                color: "#f0fdf4",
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
                color: "#86efac",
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
          cfg={{ accent: pine, secondaryText: "#15803d", bodyText: "#052e16" }}
        />
      </div>
    </div>
  );
}
