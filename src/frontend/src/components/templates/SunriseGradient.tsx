import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function SunriseGradient({ data, isPrint = false }: Props) {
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
  const orange = "#F97316";
  const yellow = "#FCD34D";
  const deepOrange = "#C2410C";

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
          <h2
            style={{
              color: deepOrange,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: `2px solid ${yellow}`,
            }}
          >
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 10, display: "flex", gap: 10 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: orange,
                  marginTop: 4,
                  flexShrink: 0,
                }}
              />
              <div>
                <div style={{ fontWeight: 700, color: "#1F2937" }}>
                  {q.degree}
                </div>
                <div style={{ color: "#6B7280" }}>
                  {q.institution}
                  {q.grade ? ` · ${q.grade}` : ""}
                </div>
                <div style={{ color: orange, fontSize: 9 }}>{q.year}</div>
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
              color: deepOrange,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: `2px solid ${yellow}`,
            }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 10,
                padding: "8px 12px",
                background: "#FFF7ED",
                borderRadius: 6,
                borderLeft: `4px solid ${orange}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: deepOrange }}>
                  {w.title}
                </span>
                <span style={{ color: "#9CA3AF", fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: orange, fontWeight: 500 }}>{w.company}</div>
              {w.description && (
                <p style={{ color: "#374151", marginTop: 3, lineHeight: 1.5 }}>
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
              color: deepOrange,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: `2px solid ${yellow}`,
            }}
          >
            Skills
          </h2>
          {skills.map((s, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 6 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 2,
                }}
              >
                <span style={{ color: "#1F2937", fontWeight: 500 }}>
                  {s.name}
                </span>
                <span style={{ color: "#6B7280", fontSize: 9 }}>{s.level}</span>
              </div>
              <div
                style={{
                  height: 5,
                  background: "#FEF3C7",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${levelToPercent(s.level)}%`,
                    background: `linear-gradient(to right, ${orange}, ${yellow})`,
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>
          ))}
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: deepOrange,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: `2px solid ${yellow}`,
            }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: 700, color: deepOrange }}>{p.name}</div>
              {p.technologies && (
                <div style={{ color: orange, fontSize: 9 }}>
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#374151" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: orange, fontSize: 9 }}>🔗 {p.link}</div>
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
              color: deepOrange,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 8,
              paddingBottom: 4,
              borderBottom: `2px solid ${yellow}`,
            }}
          >
            Languages
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                style={{
                  background: "#FFF7ED",
                  color: deepOrange,
                  border: `1px solid ${yellow}`,
                  padding: "2px 8px",
                  borderRadius: 4,
                  fontSize: 9,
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
          background: `linear-gradient(135deg, ${orange} 0%, ${yellow} 100%)`,
          padding: "24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -20,
            right: -20,
            width: 100,
            height: 100,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -30,
            left: "40%",
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            position: "relative",
          }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid white",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              }}
            />
          ) : (
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontSize: 24,
                fontWeight: 700,
                border: "3px solid white",
              }}
            >
              {personalDetails.name ? personalDetails.name[0] : "?"}
            </div>
          )}
          <div>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: "white",
                textShadow: "0 1px 3px rgba(0,0,0,0.2)",
              }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
                marginTop: 4,
                color: "rgba(255,255,255,0.9)",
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
                  color: "rgba(255,255,255,0.8)",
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
