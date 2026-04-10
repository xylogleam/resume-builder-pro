import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function RoyalPurpleClassic({ data, isPrint = false }: Props) {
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
  const purple = "#581C87";
  const purpleLight = "#E9D5FF";
  const purpleMid = "#7E22CE";
  const gold = "#D97706";

  const mainSections: Record<string, React.ReactNode> = {
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: purple,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: `2px solid ${purpleLight}`,
              paddingBottom: 4,
              marginBottom: 10,
            }}
          >
            Professional Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: 12,
                paddingLeft: 12,
                borderLeft: `3px solid ${purpleLight}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: purple }}>
                  {w.title}
                </span>
                <span style={{ color: "#9CA3AF", fontSize: 9 }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: purpleMid, fontStyle: "italic" }}>
                {w.company}
              </div>
              {w.description && (
                <p style={{ color: "#374151", marginTop: 3, lineHeight: 1.6 }}>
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
              color: purple,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: `2px solid ${purpleLight}`,
              paddingBottom: 4,
              marginBottom: 10,
            }}
          >
            Notable Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: 8 }}>
              <div style={{ fontWeight: 700, color: purple }}>{p.name}</div>
              {p.technologies && (
                <div
                  style={{ color: purpleMid, fontSize: 9, fontStyle: "italic" }}
                >
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#374151" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: gold, fontSize: 9 }}>🔗 {p.link}</div>
              )}
            </div>
          ))}
        </section>
      ) : null,
  };

  const sidebarSections: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: purpleLight,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: `1px solid ${purpleLight}40`,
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
              <div style={{ color: purpleLight }}>{q.institution}</div>
              {q.grade && (
                <div style={{ color: "#C4B5FD", fontSize: 9 }}>
                  Grade: {q.grade}
                </div>
              )}
              <div style={{ color: "#A78BFA", fontSize: 9 }}>{q.year}</div>
            </div>
          ))}
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="s" style={{ marginBottom: 16 }}>
          <h2
            style={{
              color: purpleLight,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: `1px solid ${purpleLight}40`,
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
                  marginBottom: 2,
                }}
              >
                <span style={{ color: "white" }}>{s.name}</span>
                <span style={{ color: "#C4B5FD", fontSize: 9 }}>{s.level}</span>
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
              color: purpleLight,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 2,
              fontSize: 9,
              borderBottom: `1px solid ${purpleLight}40`,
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
                marginBottom: 4,
              }}
            >
              <span style={{ color: "white" }}>{l.name}</span>
              <span style={{ color: "#A78BFA", fontSize: 9 }}>{l.level}</span>
            </div>
          ))}
        </section>
      ) : null,
  };

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        display: "flex",
        fontFamily: "Georgia, serif",
        color: "#1F2937",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "30%",
          background: purple,
          padding: "24px 16px",
          flexShrink: 0,
        }}
      >
        {/* Ornate top border */}
        <div
          style={{
            borderTop: `3px solid ${gold}`,
            borderBottom: `1px solid ${gold}`,
            padding: "4px 0",
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          <div
            style={{
              height: 2,
              background: `linear-gradient(to right, transparent, ${gold}, transparent)`,
            }}
          />
        </div>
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
              border: `3px solid ${gold}`,
            }}
          />
        ) : (
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: `${purpleLight}20`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: purpleLight,
              fontSize: 24,
              fontWeight: 700,
              margin: "0 auto 12px",
              border: `3px solid ${gold}`,
            }}
          >
            {personalDetails.name ? personalDetails.name[0] : "?"}
          </div>
        )}
        <div style={{ color: "white", marginBottom: 16, fontSize: 9 }}>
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
      {/* Main content */}
      <div style={{ flex: 1, padding: "24px 20px", background: "#FAFAFA" }}>
        <div
          style={{
            borderBottom: `3px double ${purple}`,
            paddingBottom: 12,
            marginBottom: 16,
          }}
        >
          <h1
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: purple,
              letterSpacing: 1,
            }}
          >
            {personalDetails.name || "Your Name"}
          </h1>
          <div
            style={{
              height: 2,
              background: `linear-gradient(to right, ${purpleLight}, transparent)`,
              marginTop: 6,
            }}
          />
        </div>
        {sectionOrder
          .filter((s) => ["workExperience", "projects"].includes(s))
          .map((s) => mainSections[s])}
      </div>
    </div>
  );
}
