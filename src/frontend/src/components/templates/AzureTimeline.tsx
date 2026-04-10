import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function AzureTimeline({ data, isPrint = false }: Props) {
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
  const accent = "#0284C7";
  const accentLight = "#BAE6FD";
  const accentDark = "#0369A1";
  const textMain = "#0C1A2E";
  const textSub = "#475569";

  const TimelineDot = () => (
    <div
      style={{
        position: "absolute",
        left: "-7px",
        top: "4px",
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        background: accent,
        border: "2px solid white",
        boxShadow: `0 0 0 2px ${accentLight}`,
      }}
    />
  );

  const SectionHeader = ({ title }: { title: string }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        marginBottom: "10px",
      }}
    >
      <div
        style={{
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: accent,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: "6px",
            height: "6px",
            borderRadius: "50%",
            background: "white",
          }}
        />
      </div>
      <h2
        style={{
          fontWeight: 800,
          fontSize: "10px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: accentDark,
        }}
      >
        {title}
      </h2>
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: "16px" }}>
          <SectionHeader title="Education" />
          <div
            style={{
              borderLeft: `2px solid ${accentLight}`,
              paddingLeft: "14px",
              position: "relative",
            }}
          >
            {qualifications.map((q, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{ marginBottom: "10px", position: "relative" }}
              >
                <TimelineDot />
                <div style={{ fontWeight: 700, color: textMain }}>
                  {q.degree}
                </div>
                <div style={{ color: accent, fontWeight: 600 }}>
                  {q.institution}
                </div>
                <div style={{ color: textSub, fontSize: "9px" }}>
                  {q.year}
                  {q.grade ? ` · Grade: ${q.grade}` : ""}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: "16px" }}>
          <SectionHeader title="Experience" />
          <div
            style={{
              borderLeft: `2px solid ${accentLight}`,
              paddingLeft: "14px",
              position: "relative",
            }}
          >
            {workExperience.map((w, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{ marginBottom: "12px", position: "relative" }}
              >
                <TimelineDot />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ fontWeight: 700, color: textMain }}>
                    {w.title}
                  </span>
                  <span style={{ color: accent, fontSize: "9px" }}>
                    {w.startDate}
                    {w.endDate ? ` – ${w.endDate}` : ""}
                  </span>
                </div>
                <div style={{ color: accentDark, fontWeight: 600 }}>
                  {w.company}
                </div>
                {w.description && (
                  <p
                    style={{
                      color: textSub,
                      marginTop: "3px",
                      lineHeight: 1.5,
                    }}
                  >
                    {w.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="s" style={{ marginBottom: "16px" }}>
          <SectionHeader title="Skills" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                style={{
                  padding: "2px 8px",
                  borderRadius: "12px",
                  background: accentLight,
                  color: accentDark,
                  fontSize: "9px",
                  fontWeight: 600,
                }}
              >
                {s.name}
                {s.level ? ` · ${s.level}` : ""}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: "16px" }}>
          <SectionHeader title="Projects" />
          <div
            style={{
              borderLeft: `2px solid ${accentLight}`,
              paddingLeft: "14px",
              position: "relative",
            }}
          >
            {projects.map((p, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{ marginBottom: "10px", position: "relative" }}
              >
                <TimelineDot />
                <div style={{ fontWeight: 700, color: textMain }}>{p.name}</div>
                {p.technologies && (
                  <div style={{ color: accent, fontSize: "9px" }}>
                    {p.technologies}
                  </div>
                )}
                {p.description && (
                  <p style={{ color: textSub, marginTop: "2px" }}>
                    {p.description}
                  </p>
                )}
                {p.link && (
                  <a href={p.link} style={{ color: accent, fontSize: "9px" }}>
                    {p.link}
                  </a>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: "16px" }}>
          <SectionHeader title="Languages" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                style={{
                  padding: "2px 8px",
                  borderRadius: "12px",
                  border: `1px solid ${accentLight}`,
                  color: accentDark,
                  fontSize: "9px",
                }}
              >
                {l.name}
                {l.level ? ` · ${l.level}` : ""}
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
        background: "#F0F9FF",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        color: textMain,
      }}
    >
      <header
        style={{
          background: `linear-gradient(135deg, ${accentDark} 0%, ${accent} 100%)`,
          padding: "20px 24px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-20px",
            right: "-20px",
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-30px",
            right: "60px",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            position: "relative",
          }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(255,255,255,0.4)",
              }}
            />
          ) : (
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                color: "white",
              }}
            >
              {(personalDetails.name || "?")[0].toUpperCase()}
            </div>
          )}
          <div>
            <h1
              style={{
                fontSize: "20px",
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
                gap: "12px",
                marginTop: "6px",
                color: accentLight,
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
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginTop: "3px",
                color: accentLight,
                fontSize: "9px",
              }}
            >
              {personalDetails.dob && <span>📅 {personalDetails.dob}</span>}
              {personalDetails.fatherName && (
                <span>👤 {personalDetails.fatherName}</span>
              )}
              {personalDetails.religion && (
                <span>{personalDetails.religion}</span>
              )}
            </div>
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
