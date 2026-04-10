import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function TwoPaneModern({ data, isPrint = false }: Props) {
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
  const indigo = "#4338CA";
  const indigoLight = "#EEF2FF";
  const indigoDark = "#312E81";

  const SectionTitle = ({
    title,
    color = indigoDark,
  }: { title: string; color?: string }) => (
    <h2
      style={{
        color,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: 2,
        fontSize: 9,
        marginBottom: 10,
        paddingBottom: 4,
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      {title}
    </h2>
  );

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        background: "white",
        fontFamily: "system-ui, sans-serif",
        color: "#1F2937",
      }}
    >
      {/* Full-width header with gradient */}
      <header
        style={{
          background: `linear-gradient(135deg, ${indigoDark} 0%, ${indigo} 100%)`,
          padding: "20px 24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(255,255,255,0.4)",
              }}
            />
          ) : (
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 22,
                fontWeight: 700,
                border: "3px solid rgba(255,255,255,0.3)",
              }}
            >
              {personalDetails.name ? personalDetails.name[0] : "?"}
            </div>
          )}
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: "white" }}>
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginTop: 4,
                color: "rgba(255,255,255,0.8)",
                fontSize: 9,
              }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>🌍 {personalDetails.nationality}</span>
              )}
              {personalDetails.cnic && <span>🪪 {personalDetails.cnic}</span>}
              {personalDetails.fatherName && (
                <span>Father: {personalDetails.fatherName}</span>
              )}
              {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
            </div>
          </div>
        </div>
      </header>
      {/* Two-pane body */}
      <div style={{ display: "flex", minHeight: 0 }}>
        {/* Left column */}
        <div
          style={{
            width: "50%",
            padding: "18px 16px",
            borderRight: "1px solid #E5E7EB",
          }}
        >
          {qualifications.length > 0 && (
            <section style={{ marginBottom: 16 }}>
              <SectionTitle title="Education" />
              {qualifications.map((q, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, color: indigoDark }}>
                    {q.degree}
                  </div>
                  <div style={{ color: indigo }}>
                    {q.institution}
                    {q.grade ? ` · ${q.grade}` : ""}
                  </div>
                  <div style={{ color: "#9CA3AF", fontSize: 9 }}>{q.year}</div>
                </div>
              ))}
            </section>
          )}
          {skills.length > 0 && (
            <section style={{ marginBottom: 16 }}>
              <SectionTitle title="Skills" />
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: 5 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: 2,
                    }}
                  >
                    <span style={{ color: "#374151" }}>{s.name}</span>
                    <span style={{ color: "#9CA3AF", fontSize: 9 }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: indigoLight,
                      borderRadius: 2,
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width:
                          s.level === "expert"
                            ? "95%"
                            : s.level === "advanced"
                              ? "80%"
                              : s.level === "intermediate"
                                ? "60%"
                                : "30%",
                        background: indigo,
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}
          {languages && languages.length > 0 && (
            <section style={{ marginBottom: 16 }}>
              <SectionTitle title="Languages" />
              {languages.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                    color: "#374151",
                    fontSize: 9,
                  }}
                >
                  <span>{l.name}</span>
                  <span style={{ color: indigo }}>{l.level}</span>
                </div>
              ))}
            </section>
          )}
        </div>
        {/* Right column */}
        <div style={{ flex: 1, padding: "18px 16px" }}>
          {workExperience.length > 0 && (
            <section style={{ marginBottom: 16 }}>
              <SectionTitle title="Experience" />
              {workExperience.map((w, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    marginBottom: 10,
                    paddingLeft: 10,
                    borderLeft: `3px solid ${indigoLight}`,
                  }}
                >
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span style={{ fontWeight: 700, color: indigoDark }}>
                      {w.title}
                    </span>
                    <span style={{ color: "#9CA3AF", fontSize: 9 }}>
                      {w.startDate}
                      {w.endDate ? ` – ${w.endDate}` : ""}
                    </span>
                  </div>
                  <div style={{ color: indigo, fontWeight: 500 }}>
                    {w.company}
                  </div>
                  {w.description && (
                    <p
                      style={{
                        color: "#374151",
                        marginTop: 2,
                        lineHeight: 1.5,
                      }}
                    >
                      {w.description}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}
          {projects.length > 0 && (
            <section style={{ marginBottom: 16 }}>
              <SectionTitle title="Projects" />
              {projects.map((p, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, color: indigoDark }}>
                    {p.name}
                  </div>
                  {p.technologies && (
                    <div style={{ color: indigo, fontSize: 9 }}>
                      {p.technologies}
                    </div>
                  )}
                  {p.description && (
                    <p style={{ color: "#374151" }}>{p.description}</p>
                  )}
                  {p.link && (
                    <div style={{ color: indigo, fontSize: 9 }}>
                      🔗 {p.link}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
      {/* Suppress unused sectionOrder warning */}
      {sectionOrder && null}
    </div>
  );
}
