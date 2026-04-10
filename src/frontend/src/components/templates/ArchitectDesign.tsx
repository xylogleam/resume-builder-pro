import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function ArchitectDesign({ data, isPrint = false }: Props) {
  const {
    personalDetails,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    sectionOrder,
    profilePictureUrl,
  } = data;
  const base = isPrint ? "text-[11px]" : "text-[10px] sm:text-[11px]";
  const black = "#111827";
  const grid = "#E5E7EB";
  const accent = "#374151";

  const GridSection = ({
    title,
    children,
  }: { title: string; children: React.ReactNode }) => (
    <section
      style={{
        marginBottom: "18px",
        padding: "12px",
        border: `1px solid ${grid}`,
        position: "relative",
        background: "white",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "-10px",
          left: "12px",
          background: "white",
          padding: "0 6px",
        }}
      >
        <h2
          style={{
            fontWeight: 900,
            fontSize: "9px",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: black,
          }}
        >
          {title}
        </h2>
      </div>
      <div style={{ marginTop: "4px" }}>{children}</div>
    </section>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <GridSection key="q" title="// Education">
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "8px",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "8px",
              }}
            >
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    color: black,
                    textTransform: "uppercase",
                    fontSize: "9px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {q.degree}
                </div>
                <div style={{ color: accent }}>
                  {q.institution}
                  {q.grade ? ` / ${q.grade}` : ""}
                </div>
              </div>
              <div
                style={{
                  color: "#9CA3AF",
                  fontSize: "9px",
                  whiteSpace: "nowrap",
                  textAlign: "right",
                }}
              >
                {q.year}
              </div>
            </div>
          ))}
        </GridSection>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <GridSection key="w" title="// Experience">
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "10px" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    color: black,
                    textTransform: "uppercase",
                    fontSize: "9px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {w.title}
                </div>
                <div
                  style={{
                    color: "#9CA3AF",
                    fontSize: "9px",
                    whiteSpace: "nowrap",
                  }}
                >
                  {w.startDate}
                  {w.endDate ? ` — ${w.endDate}` : ""}
                </div>
              </div>
              <div style={{ color: accent, fontWeight: 600 }}>{w.company}</div>
              {w.description && (
                <p
                  style={{
                    color: "#4B5563",
                    marginTop: "3px",
                    lineHeight: "1.5",
                  }}
                >
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </GridSection>
      ) : null,
    skills:
      skills.length > 0 ? (
        <GridSection key="s" title="// Skills">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4px",
            }}
          >
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    background: black,
                    transform: "rotate(45deg)",
                    flexShrink: 0,
                  }}
                />
                <span style={{ color: black }}>{s.name}</span>
                <span style={{ color: "#9CA3AF", fontSize: "9px" }}>
                  {s.level}
                </span>
              </div>
            ))}
          </div>
        </GridSection>
      ) : null,
    projects:
      projects.length > 0 ? (
        <GridSection key="p" title="// Projects">
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "8px" }}>
              <div
                style={{
                  fontWeight: 700,
                  color: black,
                  textTransform: "uppercase",
                  fontSize: "9px",
                  letterSpacing: "0.05em",
                }}
              >
                {p.name}
              </div>
              {p.technologies && (
                <div style={{ color: accent, fontSize: "9px" }}>
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#4B5563" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: "#6B7280", fontSize: "9px" }}>
                  {p.link}
                </div>
              )}
            </div>
          ))}
        </GridSection>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <GridSection key="l" title="// Languages">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <div
                  style={{
                    width: "5px",
                    height: "5px",
                    background: black,
                    transform: "rotate(45deg)",
                  }}
                />
                <span style={{ color: black }}>{l.name}</span>
                <span style={{ color: "#9CA3AF", fontSize: "9px" }}>
                  ({l.level})
                </span>
              </div>
            ))}
          </div>
        </GridSection>
      ) : null,
  };

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        background: "#FAFAFA",
        fontFamily: "'Courier New', 'Lucida Console', monospace",
        color: black,
      }}
    >
      {/* Grid background pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(${grid} 1px, transparent 1px), linear-gradient(90deg, ${grid} 1px, transparent 1px)`,
          backgroundSize: "20px 20px",
          pointerEvents: "none",
        }}
      />
      <header
        style={{ padding: "24px", background: black, position: "relative" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "64px",
                height: "64px",
                objectFit: "cover",
                filter: "grayscale(30%)",
                border: "2px solid rgba(255,255,255,0.3)",
              }}
            />
          ) : (
            <div
              style={{
                width: "64px",
                height: "64px",
                background: "rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "2px solid rgba(255,255,255,0.3)",
                color: "white",
                fontSize: "22px",
                fontWeight: 700,
              }}
            >
              {(personalDetails.name || "?")[0].toUpperCase()}
            </div>
          )}
          <div>
            <h1
              style={{
                fontSize: "20px",
                fontWeight: 900,
                color: "white",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              {personalDetails.name || "YOUR NAME"}
            </h1>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "6px",
                color: "rgba(255,255,255,0.6)",
                fontSize: "9px",
                fontFamily: "monospace",
              }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
              {personalDetails.cnic && <span>ID: {personalDetails.cnic}</span>}
              {personalDetails.nationality && (
                <span>{personalDetails.nationality}</span>
              )}
              {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
              {personalDetails.fatherName && (
                <span>F: {personalDetails.fatherName}</span>
              )}
            </div>
          </div>
        </div>
      </header>
      <div style={{ padding: "20px 24px", position: "relative" }}>
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </div>
    </div>
  );
}
