import type { Language, Reference, ResumeData } from "../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

// Shared text overflow style for all text elements — critical for PDF
const textSafe: React.CSSProperties = {
  wordWrap: "break-word",
  overflowWrap: "break-word",
  wordBreak: "break-word",
  whiteSpace: "normal",
  maxWidth: "100%",
};

export default function TemplateModern({ data, isPrint = false }: Props) {
  const {
    personalDetails,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    references,
    sectionOrder,
    profilePictureUrl,
    aboutMe,
  } = data;
  const langs: Language[] = languages ?? [];
  const refs: Reference[] = references ?? [];

  const levelPct: Record<string, number> = {
    beginner: 25,
    elementary: 30,
    basic: 25,
    intermediate: 50,
    "upper intermediate": 65,
    advanced: 75,
    fluent: 90,
    expert: 100,
    proficient: 75,
    native: 100,
  };

  const sectionLabel: React.CSSProperties = {
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontSize: "8.5pt",
    color: "rgba(255,255,255,0.65)",
    marginBottom: "7px",
    ...textSafe,
  };

  const sidebarSections: Record<string, React.ReactNode> = {
    skills:
      skills.length > 0 ? (
        <div key="skills" style={{ marginBottom: "14px", ...textSafe }}>
          <h3 style={sectionLabel}>Skills</h3>
          {skills.map((s, i) => {
            const pct = levelPct[s.level?.toLowerCase() ?? ""] ?? 60;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "6px", ...textSafe }}>
                <span
                  style={{
                    color: "rgba(255,255,255,0.88)",
                    fontSize: "9.5pt",
                    ...textSafe,
                  }}
                >
                  {s.name}
                </span>
                <div
                  style={{
                    marginTop: "2px",
                    height: "4px",
                    borderRadius: "2px",
                    backgroundColor: "rgba(255,255,255,0.18)",
                    width: "100%",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "4px",
                      borderRadius: "2px",
                      backgroundColor: "rgba(255,255,255,0.65)",
                      width: `${pct}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : null,

    qualifications:
      qualifications.length > 0 ? (
        <div key="qualifications" style={{ marginBottom: "14px", ...textSafe }}>
          <h3 style={sectionLabel}>Education</h3>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "8px", ...textSafe }}>
              <div
                style={{
                  fontWeight: "600",
                  color: "rgba(255,255,255,0.9)",
                  fontSize: "9.5pt",
                  ...textSafe,
                }}
              >
                {q.degree}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.68)",
                  fontSize: "9pt",
                  ...textSafe,
                }}
              >
                {q.institution}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.48)",
                  fontSize: "8.5pt",
                  ...textSafe,
                }}
              >
                {q.year}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
            </div>
          ))}
        </div>
      ) : null,

    languages:
      langs.length > 0 ? (
        <div key="languages" style={{ marginBottom: "14px", ...textSafe }}>
          <h3 style={sectionLabel}>Languages</h3>
          {langs.map((l, i) => {
            const pct = levelPct[l.level?.toLowerCase() ?? ""] ?? 60;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "6px", ...textSafe }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "2px",
                  }}
                >
                  <span
                    style={{
                      color: "rgba(255,255,255,0.88)",
                      fontSize: "9.5pt",
                      ...textSafe,
                    }}
                  >
                    {l.name}
                  </span>
                  <span
                    style={{ color: "rgba(255,255,255,0.48)", fontSize: "8pt" }}
                  >
                    {l.level}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: "2px",
                    height: "4px",
                    borderRadius: "2px",
                    backgroundColor: "rgba(255,255,255,0.18)",
                    width: "100%",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "4px",
                      borderRadius: "2px",
                      backgroundColor: "rgba(45,212,191,0.78)",
                      width: `${pct}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : null,
  };

  const mainSectionLabel: React.CSSProperties = {
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontSize: "8.5pt",
    color: "#0d9488",
    marginBottom: "7px",
    ...textSafe,
  };

  const mainSections: Record<string, React.ReactNode> = {
    aboutMe: aboutMe?.trim() ? (
      <section key="aboutMe" style={{ marginBottom: "14px", ...textSafe }}>
        <h2 style={mainSectionLabel}>About Me</h2>
        <p style={{ color: "#4b5563", lineHeight: "1.55", ...textSafe }}>
          {aboutMe}
        </p>
      </section>
    ) : null,

    workExperience:
      workExperience.length > 0 ? (
        <section
          key="workExperience"
          style={{ marginBottom: "14px", ...textSafe }}
        >
          <h2 style={mainSectionLabel}>Experience</h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "10px",
                paddingLeft: "10px",
                borderLeft: "2px solid #99f6e4",
                ...textSafe,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "4px",
                }}
              >
                <span
                  style={{ fontWeight: "600", color: "#111827", ...textSafe }}
                >
                  {w.title}
                </span>
                <span
                  style={{ color: "#9ca3af", fontSize: "9pt", flexShrink: 0 }}
                >
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div
                style={{
                  color: "#0f766e",
                  fontWeight: "500",
                  fontSize: "9.5pt",
                  ...textSafe,
                }}
              >
                {w.company}
              </div>
              {w.description && (
                <p
                  style={{
                    marginTop: "4px",
                    color: "#4b5563",
                    lineHeight: "1.5",
                    ...textSafe,
                  }}
                >
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,

    projects:
      projects.length > 0 ? (
        <section key="projects" style={{ marginBottom: "14px", ...textSafe }}>
          <h2 style={mainSectionLabel}>Projects</h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "10px",
                paddingLeft: "10px",
                borderLeft: "2px solid #99f6e4",
                ...textSafe,
              }}
            >
              <div style={{ fontWeight: "600", color: "#111827", ...textSafe }}>
                {p.name}
              </div>
              {p.technologies && (
                <div
                  style={{ color: "#0f766e", fontSize: "8.5pt", ...textSafe }}
                >
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#4b5563", lineHeight: "1.5", ...textSafe }}>
                  {p.description}
                </p>
              )}
              {p.link && (
                <div
                  style={{ color: "#1d4ed8", fontSize: "8.5pt", ...textSafe }}
                >
                  {p.link}
                </div>
              )}
            </div>
          ))}
        </section>
      ) : null,

    references:
      refs.length > 0 ? (
        <section key="references" style={{ marginBottom: "14px", ...textSafe }}>
          <h2 style={mainSectionLabel}>References</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
            }}
          >
            {refs.map((r, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  paddingLeft: "8px",
                  borderLeft: "2px solid #99f6e4",
                  ...textSafe,
                }}
              >
                <div
                  style={{ fontWeight: "600", color: "#111827", ...textSafe }}
                >
                  {r.name}
                </div>
                {r.position && (
                  <div
                    style={{ color: "#0f766e", fontSize: "9pt", ...textSafe }}
                  >
                    {r.position}
                  </div>
                )}
                {r.company && (
                  <div
                    style={{ color: "#6b7280", fontSize: "9pt", ...textSafe }}
                  >
                    {r.company}
                  </div>
                )}
                {r.phone && (
                  <div
                    style={{ color: "#6b7280", fontSize: "8.5pt", ...textSafe }}
                  >
                    {r.phone}
                  </div>
                )}
                {r.email && (
                  <div
                    style={{ color: "#6b7280", fontSize: "8.5pt", ...textSafe }}
                  >
                    {r.email}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null,
  };

  const sidebarOrder = sectionOrder.filter(
    (s) => s === "skills" || s === "qualifications" || s === "languages",
  );
  const mainOrder = sectionOrder.filter(
    (s) =>
      s === "aboutMe" ||
      s === "workExperience" ||
      s === "projects" ||
      s === "references",
  );

  const sidebarWidth = isPrint ? "35%" : "36%";

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#111827",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: "10pt",
        lineHeight: "1.5",
        width: "100%",
        minHeight: isPrint ? "297mm" : undefined,
        display: "flex",
        overflow: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: sidebarWidth,
          flexShrink: 0,
          backgroundColor: "#1e3a5f",
          padding: isPrint ? "18px 14px" : "16px 14px",
          display: "flex",
          flexDirection: "column",
          color: "#ffffff",
          overflow: "hidden",
          boxSizing: "border-box",
          ...textSafe,
        }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid rgba(255,255,255,0.28)",
              marginBottom: "10px",
              alignSelf: "center",
              flexShrink: 0,
            }}
          />
        ) : (
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20pt",
              fontWeight: "bold",
              color: "#ffffff",
              marginBottom: "10px",
              alignSelf: "center",
              flexShrink: 0,
            }}
          >
            {(personalDetails.name || "?")[0]?.toUpperCase()}
          </div>
        )}
        <h3
          style={{
            fontWeight: "bold",
            fontSize: "8.5pt",
            textAlign: "center",
            color: "rgba(255,255,255,0.55)",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            marginBottom: "8px",
            ...textSafe,
          }}
        >
          Contact
        </h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "3px",
            color: "rgba(255,255,255,0.78)",
            marginBottom: "14px",
            fontSize: "8.5pt",
            ...textSafe,
          }}
        >
          {personalDetails.email && (
            <span style={textSafe}>{personalDetails.email}</span>
          )}
          {personalDetails.phone && (
            <span style={textSafe}>{personalDetails.phone}</span>
          )}
          {personalDetails.nationality && (
            <span style={textSafe}>{personalDetails.nationality}</span>
          )}
          {personalDetails.cnic && (
            <span style={textSafe}>CNIC: {personalDetails.cnic}</span>
          )}
          {personalDetails.dob && (
            <span style={textSafe}>DOB: {personalDetails.dob}</span>
          )}
          {personalDetails.fatherName && (
            <span style={textSafe}>F/N: {personalDetails.fatherName}</span>
          )}
          {personalDetails.religion && (
            <span style={textSafe}>Religion: {personalDetails.religion}</span>
          )}
        </div>
        {sidebarOrder.map((s) => sidebarSections[s])}
      </aside>

      {/* Main content */}
      <main
        style={{
          flex: 1,
          padding: isPrint ? "18px 16px" : "16px 14px",
          overflow: "hidden",
          boxSizing: "border-box",
          minWidth: 0,
          ...textSafe,
        }}
      >
        <header
          style={{
            marginBottom: "14px",
            paddingBottom: "10px",
            borderBottom: "2px solid #0d9488",
            ...textSafe,
          }}
        >
          <h1
            style={{
              fontSize: isPrint ? "17pt" : "15pt",
              fontWeight: "bold",
              color: "#111827",
              margin: "0 0 4px 0",
              ...textSafe,
            }}
          >
            {personalDetails.name || "Your Name"}
          </h1>
          {(personalDetails.fatherName || personalDetails.dob) && (
            <div
              style={{
                color: "#6b7280",
                fontSize: "8.5pt",
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                ...textSafe,
              }}
            >
              {personalDetails.fatherName && (
                <span style={textSafe}>S/O {personalDetails.fatherName}</span>
              )}
              {personalDetails.dob && (
                <span style={textSafe}>DOB: {personalDetails.dob}</span>
              )}
            </div>
          )}
        </header>
        {mainOrder.map((s) => mainSections[s])}
      </main>
    </div>
  );
}
