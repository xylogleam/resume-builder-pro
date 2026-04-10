import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function PhotoSidebar({ data, isPrint = false }: Props) {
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
  const blue = "#1E3A8A";
  const blueLight = "#DBEAFE";
  const blueMid = "#3B82F6";

  const levelToPercent = (level: string): number => {
    const map: Record<string, number> = {
      beginner: 25,
      intermediate: 55,
      advanced: 80,
      expert: 95,
    };
    return map[level?.toLowerCase()] ?? 60;
  };

  const mainSections: Record<string, React.ReactNode> = {
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: blue,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 10,
              paddingBottom: 4,
              borderBottom: `2px solid ${blueLight}`,
            }}
          >
            Work Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 10,
                paddingLeft: 12,
                borderLeft: `3px solid ${blueLight}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: blue }}>{w.title}</span>
                <span style={{ color: "#9CA3AF", fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: blueMid, fontWeight: 500 }}>{w.company}</div>
              {w.description && (
                <p style={{ color: "#374151", marginTop: 3, lineHeight: 1.5 }}>
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: blue,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 10,
              paddingBottom: 4,
              borderBottom: `2px solid ${blueLight}`,
            }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: 700, color: blue }}>{p.name}</div>
              {p.technologies && (
                <div style={{ color: blueMid, fontSize: 9 }}>
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#374151" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: blueMid, fontSize: 9 }}>🔗 {p.link}</div>
              )}
            </div>
          ))}
        </section>
      ) : null,
  };

  const sidebarSections: Record<string, React.ReactNode> = {
    skills:
      skills.length > 0 ? (
        <section key="s" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: "rgba(255,255,255,0.7)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: "1px solid rgba(255,255,255,0.15)",
              paddingBottom: 4,
              marginBottom: 8,
            }}
          >
            Skills
          </h2>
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
                <span style={{ color: "rgba(255,255,255,0.9)" }}>{s.name}</span>
              </div>
              <div
                style={{
                  height: 4,
                  background: "rgba(255,255,255,0.15)",
                  borderRadius: 2,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${levelToPercent(s.level)}%`,
                    background: blueLight,
                    borderRadius: 2,
                  }}
                />
              </div>
            </div>
          ))}
        </section>
      ) : null,
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: "rgba(255,255,255,0.7)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: "1px solid rgba(255,255,255,0.15)",
              paddingBottom: 4,
              marginBottom: 8,
            }}
          >
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: 700, color: "white" }}>{q.degree}</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 9 }}>
                {q.institution}
              </div>
              {q.grade && (
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9 }}>
                  Grade: {q.grade}
                </div>
              )}
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9 }}>
                {q.year}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: "rgba(255,255,255,0.7)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: "1px solid rgba(255,255,255,0.15)",
              paddingBottom: 4,
              marginBottom: 8,
            }}
          >
            Languages
          </h2>
          {languages.map((l, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 3,
                fontSize: 9,
              }}
            >
              <span style={{ color: "rgba(255,255,255,0.9)" }}>{l.name}</span>
              <span style={{ color: "rgba(255,255,255,0.5)" }}>{l.level}</span>
            </div>
          ))}
        </section>
      ) : null,
  };

  return (
    <div
      className={`${base} w-full h-full`}
      style={{ display: "flex", fontFamily: "system-ui, sans-serif" }}
    >
      {/* Photo/sidebar panel */}
      <div
        style={{
          width: "40%",
          background: blue,
          padding: "24px 16px",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            style={{
              width: "100%",
              aspectRatio: "1",
              objectFit: "cover",
              borderRadius: 8,
              marginBottom: 16,
              boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
            }}
          />
        ) : (
          <div
            style={{
              width: "100%",
              aspectRatio: "1",
              background: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(255,255,255,0.5)",
              fontSize: 48,
              fontWeight: 300,
              borderRadius: 8,
              marginBottom: 16,
            }}
          >
            {personalDetails.name ? personalDetails.name[0] : "?"}
          </div>
        )}
        <h1
          style={{
            fontSize: 16,
            fontWeight: 800,
            color: "white",
            marginBottom: 4,
            textAlign: "center",
          }}
        >
          {personalDetails.name || "Your Name"}
        </h1>
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: 10,
            marginBottom: 16,
          }}
        >
          <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 9 }}>
            {personalDetails.email && (
              <div style={{ marginBottom: 3 }}>✉ {personalDetails.email}</div>
            )}
            {personalDetails.phone && (
              <div style={{ marginBottom: 3 }}>📞 {personalDetails.phone}</div>
            )}
            {personalDetails.nationality && (
              <div style={{ marginBottom: 3 }}>
                🌍 {personalDetails.nationality}
              </div>
            )}
            {personalDetails.cnic && (
              <div style={{ marginBottom: 3 }}>🪪 {personalDetails.cnic}</div>
            )}
            {personalDetails.fatherName && (
              <div style={{ marginBottom: 3 }}>
                Father: {personalDetails.fatherName}
              </div>
            )}
            {personalDetails.dob && (
              <div style={{ marginBottom: 3 }}>DOB: {personalDetails.dob}</div>
            )}
            {personalDetails.religion && (
              <div style={{ marginBottom: 3 }}>{personalDetails.religion}</div>
            )}
          </div>
        </div>
        {sectionOrder
          .filter(
            (s) =>
              !["personalDetails", "workExperience", "projects"].includes(s),
          )
          .map((s) => sidebarSections[s])}
      </div>
      {/* Main content */}
      <div style={{ flex: 1, background: "white", padding: "28px 20px" }}>
        <div
          style={{
            marginBottom: 20,
            paddingBottom: 12,
            borderBottom: `3px solid ${blue}`,
          }}
        >
          <h1 style={{ fontSize: 22, fontWeight: 800, color: blue }}>
            {personalDetails.name || "Your Name"}
          </h1>
        </div>
        {sectionOrder
          .filter((s) => ["workExperience", "projects"].includes(s))
          .map((s) => mainSections[s])}
      </div>
    </div>
  );
}
