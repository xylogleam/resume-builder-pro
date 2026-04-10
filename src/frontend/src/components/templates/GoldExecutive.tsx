import { AllSections, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

const gold = "#b45309";

export default function GoldExecutive({
  data,
  isPrint = false,
}: TemplateProps) {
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
          background: "linear-gradient(135deg, #1a1200 0%, #92400e 100%)",
          padding: "20px 24px",
          borderBottom: "3px solid #d97706",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #d97706",
                flexShrink: 0,
              }}
            />
          ) : (
            <div
              style={{
                width: "72px",
                height: "72px",
                borderRadius: "50%",
                background: "rgba(217,119,6,0.2)",
                border: "3px solid #d97706",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 700,
                color: "#fde68a",
                flexShrink: 0,
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div style={{ minWidth: 0 }}>
            <h1
              style={{
                color: "#fef3c7",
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
                color: "#fde68a",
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
          cfg={{ accent: gold, secondaryText: "#92400e", bodyText: "#1c1200" }}
        />
      </div>
    </div>
  );
}
