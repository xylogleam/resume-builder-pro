import type { ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function BoutiqueStyle({ data, isPrint = false }: Props) {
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
  const rose = "#F43F5E";
  const roseLight = "#FFE4E6";
  const roseDark = "#9F1239";
  const roseMid = "#FB7185";
  const cream = "#FFF1F2";

  const StarRating = ({ level }: { level: string }) => {
    const levels = [
      "beginner",
      "elementary",
      "intermediate",
      "upper-intermediate",
      "advanced",
      "native",
    ];
    const filled = Math.min(
      5,
      Math.max(1, levels.indexOf(level?.toLowerCase()) + 1),
    );
    return (
      <span style={{ color: rose, fontSize: "10px" }}>
        {"★".repeat(filled)}
        {"☆".repeat(5 - filled)}
      </span>
    );
  };

  const SectionDivider = ({ title }: { title: string }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "12px",
      }}
    >
      <div style={{ height: "1px", background: roseMid, flex: "0 0 20px" }} />
      <h2
        style={{
          color: roseDark,
          fontWeight: 700,
          fontSize: "9px",
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </h2>
      <div style={{ flex: 1, height: "1px", background: roseLight }} />
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="q" style={{ marginBottom: "16px" }}>
          <SectionDivider title="Education" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "8px",
                padding: "6px 10px",
                background: cream,
                borderRadius: "4px",
              }}
            >
              <div style={{ fontWeight: 700, color: roseDark }}>{q.degree}</div>
              <div style={{ color: rose, fontStyle: "italic" }}>
                {q.institution}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
              <div style={{ color: "#9CA3AF", fontSize: "9px" }}>{q.year}</div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="w" style={{ marginBottom: "16px" }}>
          <SectionDivider title="Experience" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 700, color: roseDark }}>
                  {w.title}
                </span>
                <span style={{ color: "#9CA3AF", fontSize: "9px" }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: rose, fontStyle: "italic" }}>
                {w.company}
              </div>
              {w.description && (
                <p
                  style={{
                    color: "#374151",
                    marginTop: "3px",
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
          <SectionDivider title="Skills" />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "6px",
            }}
          >
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{ display: "flex", flexDirection: "column", gap: "2px" }}
              >
                <span style={{ color: roseDark, fontWeight: 500 }}>
                  {s.name}
                </span>
                <StarRating level={s.level} />
              </div>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="p" style={{ marginBottom: "16px" }}>
          <SectionDivider title="Projects" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              style={{
                marginBottom: "8px",
                padding: "6px 10px",
                background: cream,
                borderRadius: "4px",
              }}
            >
              <div style={{ fontWeight: 700, color: roseDark }}>{p.name}</div>
              {p.technologies && (
                <div
                  style={{
                    color: roseMid,
                    fontSize: "9px",
                    fontStyle: "italic",
                  }}
                >
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#374151" }}>{p.description}</p>
              )}
              {p.link && (
                <div style={{ color: rose, fontSize: "9px" }}>🔗 {p.link}</div>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      languages && languages.length > 0 ? (
        <section key="l" style={{ marginBottom: "16px" }}>
          <SectionDivider title="Languages" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {languages.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ textAlign: "center", minWidth: "60px" }}>
                <div style={{ color: roseDark, fontWeight: 500 }}>{l.name}</div>
                <StarRating level={l.level} />
              </div>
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
        fontFamily: "'Georgia', 'Palatino', serif",
        color: "#1F2937",
      }}
    >
      <header
        style={{
          background: roseLight,
          padding: "24px",
          textAlign: "center",
          borderBottom: "1px solid #FECDD3",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: `linear-gradient(to right, ${roseDark}, ${rose}, ${roseMid})`,
          }}
        />
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              objectFit: "cover",
              margin: "0 auto 10px",
              display: "block",
              border: `3px solid ${rose}`,
            }}
          />
        ) : (
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "50%",
              background: roseLight,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: rose,
              fontSize: "26px",
              fontWeight: 700,
              margin: "0 auto 10px",
              border: `3px solid ${rose}`,
            }}
          >
            {(personalDetails.name || "?")[0].toUpperCase()}
          </div>
        )}
        <h1
          style={{
            fontSize: "22px",
            fontWeight: 300,
            color: roseDark,
            letterSpacing: "0.1em",
            fontStyle: "italic",
          }}
        >
          {personalDetails.name || "Your Name"}
        </h1>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
            marginTop: "6px",
            color: rose,
            fontSize: "9px",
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
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "10px",
              marginTop: "3px",
              color: roseMid,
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
      </header>
      <div style={{ padding: "20px 24px" }}>
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </div>
    </div>
  );
}
