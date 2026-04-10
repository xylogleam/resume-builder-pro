import type { Language, Reference, ResumeData } from "../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

// Shared text overflow style for all text elements in both screen and PDF
const textSafe: React.CSSProperties = {
  wordWrap: "break-word",
  overflowWrap: "break-word",
  wordBreak: "break-word",
  whiteSpace: "normal",
  maxWidth: "100%",
};

export default function TemplateClassic({ data, isPrint = false }: Props) {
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

  const sectionMap: Record<string, React.ReactNode> = {
    aboutMe: aboutMe?.trim() ? (
      <section key="aboutMe" style={{ marginBottom: "14px", ...textSafe }}>
        <h2
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "11pt",
            fontWeight: "bold",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: "#1a1a1a",
            borderBottom: "1px solid #9ca3af",
            paddingBottom: "3px",
            marginBottom: "6px",
            ...textSafe,
          }}
        >
          About Me
        </h2>
        <p style={{ color: "#374151", lineHeight: "1.55", ...textSafe }}>
          {aboutMe}
        </p>
      </section>
    ) : null,

    qualifications:
      qualifications.length > 0 ? (
        <section
          key="qualifications"
          style={{ marginBottom: "14px", ...textSafe }}
        >
          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "11pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#1a1a1a",
              borderBottom: "1px solid #9ca3af",
              paddingBottom: "3px",
              marginBottom: "6px",
              ...textSafe,
            }}
          >
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "8px", ...textSafe }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "4px",
                }}
              >
                <span style={{ fontWeight: "600", ...textSafe }}>
                  {q.degree}
                </span>
                <span
                  style={{ color: "#6b7280", fontSize: "10pt", flexShrink: 0 }}
                >
                  {q.year}
                </span>
              </div>
              <div style={{ color: "#4b5563", ...textSafe }}>
                {q.institution}
                {q.grade ? ` — ${q.grade}` : ""}
              </div>
            </div>
          ))}
        </section>
      ) : null,

    workExperience:
      workExperience.length > 0 ? (
        <section
          key="workExperience"
          style={{ marginBottom: "14px", ...textSafe }}
        >
          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "11pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#1a1a1a",
              borderBottom: "1px solid #9ca3af",
              paddingBottom: "3px",
              marginBottom: "6px",
              ...textSafe,
            }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "10px", ...textSafe }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "4px",
                }}
              >
                <span style={{ fontWeight: "600", ...textSafe }}>
                  {w.title}
                </span>
                <span
                  style={{ color: "#6b7280", fontSize: "9.5pt", flexShrink: 0 }}
                >
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div
                style={{ color: "#4b5563", fontStyle: "italic", ...textSafe }}
              >
                {w.company}
              </div>
              {w.description && (
                <p
                  style={{
                    marginTop: "3px",
                    color: "#374151",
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

    skills:
      skills.length > 0 ? (
        <section key="skills" style={{ marginBottom: "14px", ...textSafe }}>
          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "11pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#1a1a1a",
              borderBottom: "1px solid #9ca3af",
              paddingBottom: "3px",
              marginBottom: "6px",
              ...textSafe,
            }}
          >
            Skills
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px" }}>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: "#374151", ...textSafe }}>
                {s.name}
                {s.level ? (
                  <span style={{ color: "#9ca3af" }}> · {s.level}</span>
                ) : (
                  ""
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,

    projects:
      projects.length > 0 ? (
        <section key="projects" style={{ marginBottom: "14px", ...textSafe }}>
          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "11pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#1a1a1a",
              borderBottom: "1px solid #9ca3af",
              paddingBottom: "3px",
              marginBottom: "6px",
              ...textSafe,
            }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "8px", ...textSafe }}>
              <div style={{ fontWeight: "600", ...textSafe }}>
                {p.name}
                {p.technologies ? (
                  <span style={{ fontWeight: "normal", color: "#6b7280" }}>
                    {" "}
                    · {p.technologies}
                  </span>
                ) : (
                  ""
                )}
              </div>
              {p.description && (
                <p style={{ color: "#374151", lineHeight: "1.5", ...textSafe }}>
                  {p.description}
                </p>
              )}
              {p.link && (
                <div
                  style={{ color: "#1d4ed8", fontSize: "9.5pt", ...textSafe }}
                >
                  {p.link}
                </div>
              )}
            </div>
          ))}
        </section>
      ) : null,

    languages:
      langs.length > 0 ? (
        <section key="languages" style={{ marginBottom: "14px", ...textSafe }}>
          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "11pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#1a1a1a",
              borderBottom: "1px solid #9ca3af",
              paddingBottom: "3px",
              marginBottom: "6px",
              ...textSafe,
            }}
          >
            Languages
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 20px" }}>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: "#374151", ...textSafe }}>
                {l.name}
                {l.level ? (
                  <span style={{ color: "#9ca3af" }}> · {l.level}</span>
                ) : (
                  ""
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,

    references:
      refs.length > 0 ? (
        <section key="references" style={{ marginBottom: "14px", ...textSafe }}>
          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "11pt",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#1a1a1a",
              borderBottom: "1px solid #9ca3af",
              paddingBottom: "3px",
              marginBottom: "6px",
              ...textSafe,
            }}
          >
            References
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "10px",
            }}
          >
            {refs.map((r, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "4px", ...textSafe }}>
                <div
                  style={{ fontWeight: "600", color: "#1a1a1a", ...textSafe }}
                >
                  {r.name}
                </div>
                {r.position && (
                  <div
                    style={{
                      color: "#4b5563",
                      fontStyle: "italic",
                      ...textSafe,
                    }}
                  >
                    {r.position}
                  </div>
                )}
                {r.company && (
                  <div style={{ color: "#6b7280", ...textSafe }}>
                    {r.company}
                  </div>
                )}
                {r.phone && (
                  <div
                    style={{ color: "#6b7280", fontSize: "9.5pt", ...textSafe }}
                  >
                    {r.phone}
                  </div>
                )}
                {r.email && (
                  <div
                    style={{ color: "#6b7280", fontSize: "9.5pt", ...textSafe }}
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

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        color: "#1a1a1a",
        fontFamily: "Georgia, 'Times New Roman', serif",
        fontSize: "10.5pt",
        lineHeight: "1.5",
        width: "100%",
        minHeight: isPrint ? "297mm" : undefined,
        padding: isPrint ? "20mm 18mm" : "24px",
        boxSizing: "border-box",
        ...textSafe,
      }}
    >
      {/* Header */}
      <header
        style={{
          textAlign: "center",
          marginBottom: "18px",
          paddingBottom: "14px",
          borderBottom: "2px solid #374151",
          ...textSafe,
        }}
      >
        {profilePictureUrl && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "10px",
            }}
          >
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "2px solid #d1d5db",
                flexShrink: 0,
              }}
            />
          </div>
        )}
        <h1
          style={{
            fontSize: isPrint ? "18pt" : "16pt",
            fontWeight: "bold",
            letterSpacing: "0.05em",
            color: "#111827",
            margin: "0 0 6px 0",
            ...textSafe,
          }}
        >
          {personalDetails.name || "Your Name"}
        </h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "4px 12px",
            color: "#4b5563",
            fontSize: "9.5pt",
          }}
        >
          {personalDetails.email && (
            <span style={textSafe}>{personalDetails.email}</span>
          )}
          {personalDetails.phone && (
            <span style={textSafe}>· {personalDetails.phone}</span>
          )}
          {personalDetails.nationality && (
            <span style={textSafe}>· {personalDetails.nationality}</span>
          )}
        </div>
        {(personalDetails.cnic || personalDetails.dob) && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "4px 12px",
              color: "#6b7280",
              fontSize: "9pt",
              marginTop: "2px",
            }}
          >
            {personalDetails.cnic && (
              <span style={textSafe}>CNIC: {personalDetails.cnic}</span>
            )}
            {personalDetails.dob && (
              <span style={textSafe}>DOB: {personalDetails.dob}</span>
            )}
          </div>
        )}
        {(personalDetails.fatherName || personalDetails.religion) && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "4px 12px",
              color: "#6b7280",
              fontSize: "9pt",
              marginTop: "2px",
            }}
          >
            {personalDetails.fatherName && (
              <span style={textSafe}>F/N: {personalDetails.fatherName}</span>
            )}
            {personalDetails.religion && (
              <span style={textSafe}>Religion: {personalDetails.religion}</span>
            )}
          </div>
        )}
      </header>

      {sectionOrder
        .filter((s) => s !== "personalDetails")
        .map((section) => sectionMap[section])}
    </div>
  );
}
