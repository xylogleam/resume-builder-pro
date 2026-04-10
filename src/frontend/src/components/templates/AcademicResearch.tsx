import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function AcademicResearch({ data, isPrint = false }: Props) {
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
  const gray = "#374151";
  const grayMid = "#6B7280";
  const grayLight = "#F9FAFB";

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gray,
              fontWeight: 700,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
              borderBottom: "1px solid #D1D5DB",
              paddingBottom: 4,
            }}
          >
            Academic Qualifications
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 10,
                display: "grid",
                gridTemplateColumns: "1fr auto",
              }}
            >
              <div>
                <div style={{ fontWeight: 600, color: "#111827" }}>
                  {q.degree}
                </div>
                <div style={{ color: grayMid, fontStyle: "italic" }}>
                  {q.institution}
                </div>
                {q.grade && (
                  <div style={{ color: grayMid, fontSize: 9 }}>
                    Grade/Result: {q.grade}
                  </div>
                )}
              </div>
              <div style={{ color: grayMid, fontSize: 9, textAlign: "right" }}>
                {q.year}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gray,
              fontWeight: 700,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
              borderBottom: "1px solid #D1D5DB",
              paddingBottom: 4,
            }}
          >
            Professional Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 600, color: "#111827" }}>
                  {w.title}
                </span>
                <span style={{ color: grayMid, fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : " – Present"}
                </span>
              </div>
              <div style={{ color: gray, fontStyle: "italic" }}>
                {w.company}
              </div>
              {w.description && (
                <p style={{ color: "#4B5563", marginTop: 3, lineHeight: 1.6 }}>
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="s" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gray,
              fontWeight: 700,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
              borderBottom: "1px solid #D1D5DB",
              paddingBottom: 4,
            }}
          >
            Research Skills & Expertise
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: gray, fontSize: 9 }}>
                {s.name}
                {i < skills.length - 1 ? " ·" : ""}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gray,
              fontWeight: 700,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
              borderBottom: "1px solid #D1D5DB",
              paddingBottom: 4,
            }}
          >
            Research & Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ fontWeight: 600, color: "#111827" }}>{p.name}</div>
              {p.technologies && (
                <div
                  style={{ color: grayMid, fontStyle: "italic", fontSize: 9 }}
                >
                  Keywords: {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#4B5563", lineHeight: 1.6 }}>
                  {p.description}
                </p>
              )}
              {p.link && (
                <div style={{ color: gray, fontSize: 9 }}>Source: {p.link}</div>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gray,
              fontWeight: 700,
              fontSize: 10,
              textTransform: "uppercase",
              letterSpacing: 2,
              marginBottom: 8,
              borderBottom: "1px solid #D1D5DB",
              paddingBottom: 4,
            }}
          >
            Languages
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: gray, fontSize: 9 }}>
                {l.name} <span style={{ color: grayMid }}>({l.level})</span>
              </span>
            ))}
          </div>
        </section>
      ) : null,
  };

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        background: "white",
        fontFamily: "Georgia, 'Times New Roman', serif",
        color: "#1F2937",
        padding: "32px 36px",
      }}
    >
      {/* Centered header */}
      <header
        style={{ textAlign: "center", marginBottom: 20, paddingBottom: 16 }}
      >
        {profilePictureUrl && (
          <img
            src={profilePictureUrl}
            alt="Profile"
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              objectFit: "cover",
              margin: "0 auto 10px",
              display: "block",
              border: "2px solid #D1D5DB",
            }}
          />
        )}
        <h1
          style={{
            fontSize: 24,
            fontWeight: 400,
            color: "#111827",
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 4,
          }}
        >
          {personalDetails.name || "Your Name"}
        </h1>
        {/* Institutional horizontal rule */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            justifyContent: "center",
            marginBottom: 8,
          }}
        >
          <div style={{ flex: 1, height: 1, background: "#6B7280" }} />
          <div
            style={{
              width: 6,
              height: 6,
              background: "#6B7280",
              transform: "rotate(45deg)",
            }}
          />
          <div style={{ flex: 1, height: 1, background: "#6B7280" }} />
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 10,
            color: grayMid,
            fontSize: 9,
          }}
        >
          {personalDetails.email && <span>✉ {personalDetails.email}</span>}
          {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
          {personalDetails.nationality && (
            <span>{personalDetails.nationality}</span>
          )}
          {personalDetails.cnic && <span>CNIC: {personalDetails.cnic}</span>}
        </div>
        {(personalDetails.fatherName ||
          personalDetails.dob ||
          personalDetails.religion) && (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
              color: "#9CA3AF",
              fontSize: 9,
              marginTop: 4,
            }}
          >
            {personalDetails.fatherName && (
              <span>Father: {personalDetails.fatherName}</span>
            )}
            {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
            {personalDetails.religion && (
              <span>{personalDetails.religion}</span>
            )}
          </div>
        )}
        <div
          style={{
            background: grayLight,
            padding: "4px 0",
            marginTop: 8,
            borderTop: "1px solid #D1D5DB",
            borderBottom: "1px solid #D1D5DB",
          }}
        />
      </header>
      {sectionOrder
        .filter((s) => s !== "personalDetails")
        .map((s) => sectionMap[s])}
    </div>
  );
}
