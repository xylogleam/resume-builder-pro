import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function FreshLime({ data, isPrint = false }: Props) {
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
  const lime = "#65A30D";
  const limeLight = "#D9F99D";
  const limeDark = "#3F6212";
  const bg = "#F7FEE7";

  const sidebarSections: Record<string, React.ReactNode> = {
    skills:
      skills.length > 0 ? (
        <section key="s" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: limeLight,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: "1px solid rgba(255,255,255,0.2)",
              paddingBottom: 4,
              marginBottom: 8,
            }}
          >
            Skills
          </h2>
          {skills.map((s, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 4 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "white",
                }}
              >
                <span>{s.name}</span>
                <span style={{ color: limeLight, fontSize: 9 }}>{s.level}</span>
              </div>
              <div
                style={{
                  height: 3,
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: 2,
                  marginTop: 2,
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
                    background: limeLight,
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
              color: limeLight,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: "1px solid rgba(255,255,255,0.2)",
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
              <div style={{ color: limeLight, fontSize: 9 }}>
                {q.institution}
              </div>
              {q.grade && (
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 9 }}>
                  Grade: {q.grade}
                </div>
              )}
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9 }}>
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
              color: limeLight,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: "1px solid rgba(255,255,255,0.2)",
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
                color: "white",
                marginBottom: 3,
                fontSize: 9,
              }}
            >
              <span>{l.name}</span>
              <span style={{ color: limeLight }}>{l.level}</span>
            </div>
          ))}
        </section>
      ) : null,
  };

  const mainSections: Record<string, React.ReactNode> = {
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: limeDark,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 10,
              paddingBottom: 4,
              borderBottom: `2px solid ${limeLight}`,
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
                borderLeft: `3px solid ${lime}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: limeDark }}>
                  {w.title}
                </span>
                <span style={{ color: "#6B7280", fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: lime, fontWeight: 500 }}>{w.company}</div>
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
              color: limeDark,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              marginBottom: 10,
              paddingBottom: 4,
              borderBottom: `2px solid ${limeLight}`,
            }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 8,
                padding: "6px 10px",
                background: "white",
                borderRadius: 6,
                boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ fontWeight: 700, color: limeDark }}>{p.name}</div>
              {p.technologies && (
                <div style={{ color: lime, fontSize: 9 }}>{p.technologies}</div>
              )}
              {p.description && (
                <p style={{ color: "#374151" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: lime, fontSize: 9 }}>🔗 {p.link}</div>
              )}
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
      <div
        style={{
          width: "35%",
          background: lime,
          padding: "24px 16px",
          flexShrink: 0,
        }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              objectFit: "cover",
              margin: "0 auto 12px",
              display: "block",
              border: "3px solid white",
            }}
          />
        ) : (
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 24,
              fontWeight: 700,
              margin: "0 auto 12px",
              border: "3px solid white",
            }}
          >
            {personalDetails.name ? personalDetails.name[0] : "?"}
          </div>
        )}
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <h1
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: "white",
              letterSpacing: 0.5,
            }}
          >
            {personalDetails.name || "Your Name"}
          </h1>
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.85)",
            fontSize: 9,
            marginBottom: 16,
          }}
        >
          {personalDetails.email && (
            <div style={{ marginBottom: 4 }}>✉ {personalDetails.email}</div>
          )}
          {personalDetails.phone && (
            <div style={{ marginBottom: 4 }}>📞 {personalDetails.phone}</div>
          )}
          {personalDetails.nationality && (
            <div style={{ marginBottom: 4 }}>
              🌍 {personalDetails.nationality}
            </div>
          )}
          {personalDetails.cnic && (
            <div style={{ marginBottom: 4 }}>🪪 {personalDetails.cnic}</div>
          )}
          {personalDetails.fatherName && (
            <div style={{ marginBottom: 4 }}>
              F/Name: {personalDetails.fatherName}
            </div>
          )}
          {personalDetails.dob && (
            <div style={{ marginBottom: 4 }}>DOB: {personalDetails.dob}</div>
          )}
          {personalDetails.religion && (
            <div style={{ marginBottom: 4 }}>{personalDetails.religion}</div>
          )}
        </div>
        {sectionOrder
          .filter(
            (s) =>
              !["personalDetails", "workExperience", "projects"].includes(s),
          )
          .map((s) => sidebarSections[s])}
      </div>
      <div style={{ flex: 1, background: bg, padding: "24px 20px" }}>
        <div
          style={{
            marginBottom: 16,
            paddingBottom: 12,
            borderBottom: `3px solid ${lime}`,
          }}
        >
          <h1 style={{ fontSize: 22, fontWeight: 800, color: limeDark }}>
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
