import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function DarkElegance({ data, isPrint = false }: Props) {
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
  const bg = "#1C1917";
  const bgCard = "#292524";
  const gold = "#F59E0B";
  const goldLight = "#FDE68A";
  const text = "#E7E5E4";
  const textMuted = "#A8A29E";

  const levelDots = (level: string) => {
    const levels = ["beginner", "intermediate", "advanced", "expert"];
    const idx = levels.indexOf(level?.toLowerCase());
    const filled = idx >= 0 ? idx + 1 : 2;
    return (
      <div style={{ display: "flex", gap: 3 }}>
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: n <= filled ? gold : `${gold}30`,
              border: `1px solid ${gold}50`,
            }}
          />
        ))}
      </div>
    );
  };

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gold,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 3,
              fontSize: 9,
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>Education</span>
            <div
              style={{
                flex: 1,
                height: 1,
                background: `linear-gradient(to right, ${gold}50, transparent)`,
              }}
            />
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 10,
                padding: "8px 12px",
                background: bgCard,
                borderRadius: 4,
                borderLeft: `3px solid ${gold}`,
              }}
            >
              <div style={{ fontWeight: 700, color: text }}>{q.degree}</div>
              <div style={{ color: goldLight }}>
                {q.institution}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
              <div style={{ color: textMuted, fontSize: 9 }}>{q.year}</div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gold,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 3,
              fontSize: 9,
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>Experience</span>
            <div
              style={{
                flex: 1,
                height: 1,
                background: `linear-gradient(to right, ${gold}50, transparent)`,
              }}
            />
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 10,
                padding: "8px 12px",
                background: bgCard,
                borderRadius: 4,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: text }}>{w.title}</span>
                <span style={{ color: textMuted, fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: gold, fontWeight: 500 }}>{w.company}</div>
              {w.description && (
                <p style={{ color: textMuted, marginTop: 3, lineHeight: 1.5 }}>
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
              color: gold,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 3,
              fontSize: 9,
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>Skills</span>
            <div
              style={{
                flex: 1,
                height: 1,
                background: `linear-gradient(to right, ${gold}50, transparent)`,
              }}
            />
          </h2>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}
          >
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "4px 8px",
                  background: bgCard,
                  borderRadius: 4,
                }}
              >
                <span style={{ color: text }}>{s.name}</span>
                {levelDots(s.level)}
              </div>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: gold,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 3,
              fontSize: 9,
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>Projects</span>
            <div
              style={{
                flex: 1,
                height: 1,
                background: `linear-gradient(to right, ${gold}50, transparent)`,
              }}
            />
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 8,
                padding: "8px 12px",
                background: bgCard,
                borderRadius: 4,
                borderTop: `1px solid ${gold}30`,
              }}
            >
              <div style={{ fontWeight: 700, color: goldLight }}>{p.name}</div>
              {p.technologies && (
                <div style={{ color: gold, fontSize: 9 }}>{p.technologies}</div>
              )}
              {p.description && (
                <p style={{ color: textMuted }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: gold, fontSize: 9 }}>🔗 {p.link}</div>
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
              color: gold,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 3,
              fontSize: 9,
              marginBottom: 10,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span>Languages</span>
            <div
              style={{
                flex: 1,
                height: 1,
                background: `linear-gradient(to right, ${gold}50, transparent)`,
              }}
            />
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                style={{
                  background: bgCard,
                  color: goldLight,
                  border: `1px solid ${gold}40`,
                  padding: "3px 10px",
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
        background: bg,
        fontFamily: "system-ui, sans-serif",
        color: text,
      }}
    >
      <header
        style={{
          padding: "24px",
          borderBottom: `1px solid ${gold}30`,
          background: bgCard,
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
                border: `3px solid ${gold}`,
                boxShadow: `0 0 20px ${gold}30`,
              }}
            />
          ) : (
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: `${gold}15`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: gold,
                fontSize: 24,
                fontWeight: 700,
                border: `3px solid ${gold}`,
              }}
            >
              {personalDetails.name ? personalDetails.name[0] : "?"}
            </div>
          )}
          <div style={{ flex: 1 }}>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: text,
                letterSpacing: 1,
              }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              style={{
                width: 40,
                height: 2,
                background: gold,
                marginTop: 4,
                marginBottom: 6,
              }}
            />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                color: textMuted,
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
                  color: textMuted,
                  fontSize: 9,
                }}
              >
                {personalDetails.fatherName && (
                  <span>F/Name: {personalDetails.fatherName}</span>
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
