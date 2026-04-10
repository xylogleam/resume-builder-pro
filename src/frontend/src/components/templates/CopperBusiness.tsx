import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function CopperBusiness({ data, isPrint = false }: Props) {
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
  const copper = "#B45309";
  const copperLight = "#FEF3C7";
  const copperMid = "#D97706";
  const copperDark = "#78350F";

  const SectionHeading = ({ title }: { title: string }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 10,
      }}
    >
      <div
        style={{ width: 4, height: 18, background: copper, borderRadius: 2 }}
      />
      <h2
        style={{
          color: copperDark,
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: 2,
          fontSize: 9,
        }}
      >
        {title}
      </h2>
      <div style={{ flex: 1, height: 1, background: `${copper}30` }} />
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: 16 }}>
          <SectionHeading title="Education" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 8, paddingLeft: 12 }}>
              <div style={{ fontWeight: 700, color: copperDark }}>
                {q.degree}
              </div>
              <div style={{ color: copper }}>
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
          <SectionHeading title="Work Experience" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 12,
                paddingLeft: 12,
                borderLeft: `3px solid ${copperLight}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: copperDark }}>
                  {w.title}
                </span>
                <span style={{ color: "#9CA3AF", fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: copper, fontWeight: 500 }}>{w.company}</div>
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
          <SectionHeading title="Skills" />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 5,
              paddingLeft: 12,
            }}
          >
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                style={{
                  background: copperLight,
                  color: copperDark,
                  border: `1px solid ${copperMid}40`,
                  padding: "2px 8px",
                  borderRadius: 3,
                  fontSize: 9,
                  fontWeight: 500,
                }}
              >
                {s.name} · {s.level}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: 16 }}>
          <SectionHeading title="Projects" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 8, paddingLeft: 12 }}>
              <div style={{ fontWeight: 700, color: copperDark }}>{p.name}</div>
              {p.technologies && (
                <div style={{ color: copper, fontSize: 9 }}>
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#374151" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: copper, fontSize: 9 }}>🔗 {p.link}</div>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: 16 }}>
          <SectionHeading title="Languages" />
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 6,
              paddingLeft: 12,
            }}
          >
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: copperDark, fontSize: 9 }}>
                {l.name} <span style={{ color: copper }}>({l.level})</span>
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
          padding: "24px",
          borderTop: `5px solid ${copper}`,
          borderBottom: `1px solid ${copperLight}`,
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
                borderRadius: 4,
                objectFit: "cover",
                border: `2px solid ${copperMid}`,
              }}
            />
          ) : (
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 4,
                background: copperLight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: copper,
                fontSize: 24,
                fontWeight: 700,
                border: `2px solid ${copperMid}`,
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
                color: copperDark,
                letterSpacing: 0.5,
              }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              style={{
                width: 40,
                height: 2,
                background: copper,
                marginTop: 4,
                marginBottom: 6,
              }}
            />
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                color: "#6B7280",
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
