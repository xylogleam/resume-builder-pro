import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function TechStartup({ data, isPrint = false }: Props) {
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
  const blue = "#2563EB";
  const blueLight = "#DBEAFE";
  const blueDark = "#1E40AF";
  const blueXLight = "#EFF6FF";

  const skillColors = [
    { bg: "#DBEAFE", text: "#1E40AF" },
    { bg: "#D1FAE5", text: "#065F46" },
    { bg: "#FEF3C7", text: "#92400E" },
    { bg: "#FCE7F3", text: "#831843" },
    { bg: "#EDE9FE", text: "#4C1D95" },
    { bg: "#FFEDD5", text: "#9A3412" },
  ];

  const SectionTitle = ({ title, icon }: { title: string; icon: string }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "10px",
      }}
    >
      <span style={{ fontSize: "12px" }}>{icon}</span>
      <h2
        style={{
          color: blueDark,
          fontWeight: 800,
          fontSize: "10px",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        }}
      >
        {title}
      </h2>
      <div style={{ flex: 1, height: "2px", background: blueLight }} />
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: "16px" }}>
          <SectionTitle title="Education" icon="🎓" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "8px",
                padding: "8px 10px",
                background: blueXLight,
                borderRadius: "6px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: blueDark }}>
                  {q.degree}
                </div>
                <div style={{ color: blue, fontWeight: 500 }}>
                  {q.institution}
                </div>
                {q.grade && (
                  <div style={{ color: "#6B7280", fontSize: "9px" }}>
                    Grade: {q.grade}
                  </div>
                )}
              </div>
              <div
                style={{
                  color: "#9CA3AF",
                  fontSize: "9px",
                  whiteSpace: "nowrap",
                  marginLeft: "8px",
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
        <section key="w" style={{ marginBottom: "16px" }}>
          <SectionTitle title="Experience" icon="💼" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "12px",
                paddingLeft: "10px",
                borderLeft: "3px solid #BFDBFE",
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
                  <div
                    style={{
                      fontWeight: 800,
                      color: blueDark,
                      fontSize: "10px",
                    }}
                  >
                    {w.company}
                  </div>
                  <div style={{ color: blue, fontWeight: 600 }}>{w.title}</div>
                </div>
                <div
                  style={{
                    background: blueLight,
                    color: blueDark,
                    padding: "2px 8px",
                    borderRadius: "10px",
                    fontSize: "8px",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    marginLeft: "8px",
                  }}
                >
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </div>
              </div>
              {w.description && (
                <p
                  style={{
                    color: "#374151",
                    marginTop: "4px",
                    lineHeight: "1.5",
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
        <section key="s" style={{ marginBottom: "16px" }}>
          <SectionTitle title="Skills" icon="⚡" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
            {skills.map((s, i) => {
              const clr = skillColors[i % skillColors.length];
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <span
                  key={i}
                  style={{
                    background: clr.bg,
                    color: clr.text,
                    padding: "3px 10px",
                    borderRadius: "10px",
                    fontSize: "9px",
                    fontWeight: 600,
                  }}
                >
                  {s.name}
                </span>
              );
            })}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: "16px" }}>
          <SectionTitle title="Projects" icon="🚀" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "10px",
                padding: "8px 10px",
                border: "1px solid #BFDBFE",
                borderRadius: "8px",
                background: "white",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div style={{ fontWeight: 700, color: blueDark }}>{p.name}</div>
                {p.link && (
                  <a
                    href={p.link}
                    style={{ color: blue, fontSize: "9px", marginLeft: "8px" }}
                  >
                    🔗 Link
                  </a>
                )}
              </div>
              {p.technologies && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "3px",
                    marginTop: "4px",
                  }}
                >
                  {p.technologies.split(",").map((t, j) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <span
                      key={j}
                      style={{
                        background: "#F3F4F6",
                        color: "#374151",
                        padding: "1px 6px",
                        borderRadius: "6px",
                        fontSize: "8px",
                      }}
                    >
                      {t.trim()}
                    </span>
                  ))}
                </div>
              )}
              {p.description && (
                <p
                  style={{
                    color: "#4B5563",
                    marginTop: "4px",
                    lineHeight: "1.5",
                  }}
                >
                  {p.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: "16px" }}>
          <SectionTitle title="Languages" icon="🌐" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                style={{
                  background: blueLight,
                  color: blueDark,
                  padding: "3px 10px",
                  borderRadius: "10px",
                  fontSize: "9px",
                  fontWeight: 600,
                }}
              >
                {l.name} · {l.level}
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
        fontFamily: "'Inter', system-ui, sans-serif",
        color: "#1F2937",
      }}
    >
      <header
        style={{
          padding: "20px 24px",
          borderBottom: "2px solid #DBEAFE",
          background: blueDark,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "12px",
                objectFit: "cover",
                border: "2px solid rgba(255,255,255,0.3)",
              }}
            />
          ) : (
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "12px",
                background: blue,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: "22px",
                fontWeight: 800,
                border: "2px solid rgba(255,255,255,0.3)",
              }}
            >
              {(personalDetails.name || "?")[0].toUpperCase()}
            </div>
          )}
          <div>
            <h1
              style={{
                fontSize: "22px",
                fontWeight: 900,
                color: "white",
                letterSpacing: "-0.02em",
              }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginTop: "5px",
                color: blueLight,
                fontSize: "9px",
              }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
              {personalDetails.cnic && <span>🪪 {personalDetails.cnic}</span>}
              {personalDetails.nationality && (
                <span>🌍 {personalDetails.nationality}</span>
              )}
            </div>
            {(personalDetails.fatherName ||
              personalDetails.dob ||
              personalDetails.religion) && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginTop: "3px",
                  color: "rgba(219,234,254,0.7)",
                  fontSize: "9px",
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
        </div>
      </header>
      <div style={{ padding: "20px 24px" }}>
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </div>
    </div>
  );
}
