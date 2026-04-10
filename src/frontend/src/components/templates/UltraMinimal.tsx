import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function UltraMinimal({ data, isPrint = false }: Props) {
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

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: 20 }}>
          <h2
            style={{
              fontWeight: 700,
              fontSize: 9,
              textTransform: "uppercase",
              letterSpacing: 3,
              color: "#111827",
              borderBottom: "1px solid #E5E7EB",
              paddingBottom: 4,
              marginBottom: 12,
            }}
          >
            Education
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
                <div style={{ color: "#6B7280" }}>
                  {q.institution}
                  {q.grade ? ` · ${q.grade}` : ""}
                </div>
              </div>
              <div
                style={{
                  color: "#9CA3AF",
                  fontSize: 9,
                  textAlign: "right",
                  whiteSpace: "nowrap",
                }}
              >
                {q.year}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: 20 }}>
          <h2
            style={{
              fontWeight: 700,
              fontSize: 9,
              textTransform: "uppercase",
              letterSpacing: 3,
              color: "#111827",
              borderBottom: "1px solid #E5E7EB",
              paddingBottom: 4,
              marginBottom: 12,
            }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 12 }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  marginBottom: 2,
                }}
              >
                <div>
                  <span style={{ fontWeight: 600, color: "#111827" }}>
                    {w.title}
                  </span>
                  <span style={{ color: "#6B7280" }}> · {w.company}</span>
                </div>
                <div
                  style={{
                    color: "#9CA3AF",
                    fontSize: 9,
                    whiteSpace: "nowrap",
                  }}
                >
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </div>
              </div>
              {w.description && (
                <p style={{ color: "#4B5563", lineHeight: 1.6 }}>
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="s" style={{ marginBottom: 20 }}>
          <h2
            style={{
              fontWeight: 700,
              fontSize: 9,
              textTransform: "uppercase",
              letterSpacing: 3,
              color: "#111827",
              borderBottom: "1px solid #E5E7EB",
              paddingBottom: 4,
              marginBottom: 12,
            }}
          >
            Skills
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px" }}>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: "#374151" }}>
                {s.name}
                <span style={{ color: "#9CA3AF" }}> · {s.level}</span>
              </span>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: 20 }}>
          <h2
            style={{
              fontWeight: 700,
              fontSize: 9,
              textTransform: "uppercase",
              letterSpacing: 3,
              color: "#111827",
              borderBottom: "1px solid #E5E7EB",
              paddingBottom: 4,
              marginBottom: 12,
            }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ fontWeight: 600, color: "#111827" }}>
                {p.name}
                {p.technologies ? (
                  <span style={{ fontWeight: 400, color: "#6B7280" }}>
                    {" "}
                    · {p.technologies}
                  </span>
                ) : null}
              </div>
              {p.description && (
                <p style={{ color: "#4B5563", lineHeight: 1.6 }}>
                  {p.description}
                </p>
              )}
              {p.link && (
                <div style={{ color: "#6B7280", fontSize: 9 }}>{p.link}</div>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: 20 }}>
          <h2
            style={{
              fontWeight: 700,
              fontSize: 9,
              textTransform: "uppercase",
              letterSpacing: 3,
              color: "#111827",
              borderBottom: "1px solid #E5E7EB",
              paddingBottom: 4,
              marginBottom: 12,
            }}
          >
            Languages
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px" }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: "#374151" }}>
                {l.name}
                <span style={{ color: "#9CA3AF" }}> · {l.level}</span>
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
        fontFamily: "'Helvetica Neue', system-ui, sans-serif",
        color: "#1F2937",
        padding: "32px 36px",
      }}
    >
      <header
        style={{
          marginBottom: 28,
          paddingBottom: 20,
          borderBottom: "2px solid #111827",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 26,
                fontWeight: 300,
                color: "#111827",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginTop: 6,
                color: "#6B7280",
                fontSize: 9,
              }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>{personalDetails.nationality}</span>
              )}
              {personalDetails.cnic && <span>{personalDetails.cnic}</span>}
            </div>
            {(personalDetails.fatherName ||
              personalDetails.dob ||
              personalDetails.religion) && (
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  marginTop: 3,
                  color: "#9CA3AF",
                  fontSize: 9,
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
          </div>
          {profilePictureUrl && (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: 56,
                height: 56,
                objectFit: "cover",
                borderRadius: 2,
                filter: "grayscale(20%)",
              }}
            />
          )}
        </div>
      </header>
      {sectionOrder
        .filter((s) => s !== "personalDetails")
        .map((s) => sectionMap[s])}
    </div>
  );
}
