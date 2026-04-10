import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function PinkModern({ data, isPrint = false }: Props) {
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
  const pink = "#DB2777";
  const pinkLight = "#FCE7F3";
  const pinkDark = "#831843";
  const pinkMid = "#EC4899";

  const levelToPercent = (level: string): number => {
    const map: Record<string, number> = {
      beginner: 25,
      intermediate: 55,
      advanced: 80,
      expert: 95,
    };
    return map[level?.toLowerCase()] ?? 60;
  };

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: pink,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "white", fontSize: 10 }}>🎓</span>
            </div>
            <h2
              style={{
                color: pinkDark,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 2,
                fontSize: 9,
              }}
            >
              Education
            </h2>
          </div>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 10,
                padding: "8px 10px",
                background: pinkLight,
                borderRadius: 8,
                borderLeft: `4px solid ${pink}`,
              }}
            >
              <div style={{ fontWeight: 700, color: pinkDark }}>{q.degree}</div>
              <div style={{ color: pinkMid }}>
                {q.institution}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
              <div style={{ color: "#9CA3AF", fontSize: 9 }}>{q.year}</div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: pink,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "white", fontSize: 10 }}>💼</span>
            </div>
            <h2
              style={{
                color: pinkDark,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 2,
                fontSize: 9,
              }}
            >
              Experience
            </h2>
          </div>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: pinkDark }}>
                  {w.title}
                </span>
                <span style={{ color: "#9CA3AF", fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: pink, fontWeight: 600 }}>{w.company}</div>
              {w.description && (
                <p style={{ color: "#4B5563", marginTop: 3, lineHeight: 1.5 }}>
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: pink,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "white", fontSize: 10 }}>⚡</span>
            </div>
            <h2
              style={{
                color: pinkDark,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 2,
                fontSize: 9,
              }}
            >
              Skills
            </h2>
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}
          >
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 2,
                  }}
                >
                  <span style={{ color: pinkDark, fontWeight: 500 }}>
                    {s.name}
                  </span>
                  <span style={{ color: "#9CA3AF", fontSize: 8 }}>
                    {levelToPercent(s.level)}%
                  </span>
                </div>
                <div
                  style={{
                    height: 5,
                    background: pinkLight,
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${levelToPercent(s.level)}%`,
                      background: `linear-gradient(to right, ${pink}, ${pinkMid})`,
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: pink,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "white", fontSize: 10 }}>🚀</span>
            </div>
            <h2
              style={{
                color: pinkDark,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 2,
                fontSize: 9,
              }}
            >
              Projects
            </h2>
          </div>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 8,
                padding: "6px 10px",
                background: pinkLight,
                borderRadius: 6,
              }}
            >
              <div style={{ fontWeight: 700, color: pinkDark }}>{p.name}</div>
              {p.technologies && (
                <div style={{ color: pinkMid, fontSize: 9 }}>
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#4B5563" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: pink, fontSize: 9 }}>🔗 {p.link}</div>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 10,
            }}
          >
            <div
              style={{
                width: 18,
                height: 18,
                background: pink,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span style={{ color: "white", fontSize: 10 }}>🌐</span>
            </div>
            <h2
              style={{
                color: pinkDark,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 2,
                fontSize: 9,
              }}
            >
              Languages
            </h2>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                style={{
                  background: pinkLight,
                  color: pinkDark,
                  border: `1px solid ${pink}40`,
                  padding: "2px 8px",
                  borderRadius: 12,
                  fontSize: 9,
                  fontWeight: 500,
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
        fontFamily: "system-ui, sans-serif",
        color: "#1F2937",
      }}
    >
      <header
        style={{
          background: `linear-gradient(135deg, ${pinkDark} 0%, ${pink} 60%, ${pinkMid} 100%)`,
          padding: "24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(255,255,255,0.5)",
              }}
            />
          ) : (
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 24,
                fontWeight: 700,
                border: "3px solid rgba(255,255,255,0.4)",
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
                gap: 8,
                marginTop: 4,
                color: "rgba(255,255,255,0.85)",
                fontSize: 9,
              }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>🌍 {personalDetails.nationality}</span>
              )}
              {personalDetails.cnic && <span>🪪 {personalDetails.cnic}</span>}
            </div>
            {(personalDetails.fatherName ||
              personalDetails.dob ||
              personalDetails.religion) && (
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  marginTop: 3,
                  color: "rgba(255,255,255,0.7)",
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
