import type { Language, Reference, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

const levelPct = (level: string): number => {
  const map: Record<string, number> = {
    beginner: 20,
    elementary: 35,
    intermediate: 55,
    "upper-intermediate": 70,
    advanced: 85,
    proficient: 95,
    native: 100,
  };
  return map[level?.toLowerCase()] ?? 50;
};

const dotLevel = (level: string): number => {
  const map: Record<string, number> = {
    beginner: 1,
    elementary: 1,
    intermediate: 2,
    "upper-intermediate": 3,
    advanced: 4,
    proficient: 5,
    native: 5,
  };
  return map[level?.toLowerCase()] ?? 3;
};

const wrapStyle: React.CSSProperties = {
  wordBreak: "break-word",
  overflowWrap: "break-word",
};

export default function DarkYellowSignature({ data, isPrint = false }: Props) {
  const {
    personalDetails: p,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    references,
    profilePictureUrl,
    aboutMe,
  } = data;
  const langs: Language[] = languages ?? [];
  const refs: Reference[] = references ?? [];

  const black = "#1A1A1A";
  const darkGray = "#2A2A2A";
  const gold = "#FFD700";
  const goldDim = "#B8860B";

  const goldSectionTitle: React.CSSProperties = {
    color: gold,
    fontSize: "8px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    marginBottom: "10px",
  };

  const rightSectionTitle: React.CSSProperties = {
    color: black,
    fontSize: "9px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "2px",
    borderBottom: `2px solid ${gold}`,
    paddingBottom: "5px",
    marginBottom: "10px",
  };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
        background: "#F8F8F6",
        width: "100%",
        minHeight: "100%",
        fontSize: isPrint ? "10px" : "9.5px",
        display: "flex",
        boxSizing: "border-box",
      }}
    >
      {/* LEFT SIDEBAR — Dark */}
      <aside
        style={{
          width: "35%",
          background: `linear-gradient(175deg, ${black} 0%, ${darkGray} 100%)`,
          minHeight: "100%",
          padding: "24px 14px",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
          boxSizing: "border-box",
        }}
      >
        {/* Decorative shapes */}
        <div
          style={{
            position: "absolute",
            top: "-20px",
            right: "-20px",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: `${gold}22`,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            left: "-15px",
            width: "60px",
            height: "60px",
            borderRadius: "50%",
            background: `${gold}18`,
            pointerEvents: "none",
          }}
        />

        {/* Profile Photo */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: "16px",
          }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "50%",
                objectFit: "cover",
                border: `3px solid ${gold}`,
                boxShadow: `0 0 20px ${gold}40`,
                display: "block",
              }}
            />
          ) : (
            <div
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "50%",
                background: darkGray,
                border: `3px solid ${gold}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 700,
                color: gold,
                boxShadow: `0 0 20px ${gold}40`,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            style={{
              color: "#FFFFFF",
              fontSize: "13px",
              fontWeight: 800,
              textAlign: "center",
              marginTop: "10px",
              lineHeight: 1.2,
              ...wrapStyle,
            }}
          >
            {p.name || "Your Name"}
          </h1>
          <div
            style={{
              width: "40px",
              height: "2px",
              background: gold,
              margin: "6px auto",
            }}
          />
          {p.nationality && (
            <div
              style={{
                color: gold,
                fontSize: "7.5px",
                textAlign: "center",
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontWeight: 500,
                ...wrapStyle,
              }}
            >
              {p.nationality}
            </div>
          )}
        </div>

        <div
          style={{
            height: "1px",
            background: `${gold}40`,
            marginBottom: "12px",
          }}
        />

        {/* Contact */}
        <div style={{ marginBottom: "14px" }}>
          <h3 style={goldSectionTitle}>Contact</h3>
          {[
            { icon: "✉", val: p.email },
            { icon: "☎", val: p.phone },
            { icon: "🪪", val: p.cnic },
            { icon: "🎂", val: p.dob ? `DOB: ${p.dob}` : "" },
            { icon: "👤", val: p.fatherName ? `F/N: ${p.fatherName}` : "" },
            { icon: "☪", val: p.religion },
            { icon: "🌍", val: p.nationality },
          ]
            .filter((x) => x.val)
            .map((x, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "7px",
                  alignItems: "flex-start",
                  marginBottom: "6px",
                }}
              >
                <span style={{ color: gold, fontSize: "9px", flexShrink: 0 }}>
                  {x.icon}
                </span>
                <span
                  style={{
                    color: "#E0E0E0",
                    fontSize: "7.5px",
                    lineHeight: 1.4,
                    ...wrapStyle,
                  }}
                >
                  {x.val}
                </span>
              </div>
            ))}
        </div>

        <div
          style={{
            height: "1px",
            background: `${gold}40`,
            marginBottom: "12px",
          }}
        />

        {/* Skills */}
        {skills.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3 style={goldSectionTitle}>Skills</h3>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "8px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "2px",
                    gap: "4px",
                  }}
                >
                  <span
                    style={{ color: "#E0E0E0", fontSize: "8px", ...wrapStyle }}
                  >
                    {s.name}
                  </span>
                  <div style={{ display: "flex", gap: "2px", flexShrink: 0 }}>
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          background:
                            d <= dotLevel(s.level) ? gold : `${gold}30`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            height: "1px",
            background: `${gold}40`,
            marginBottom: "12px",
          }}
        />

        {/* Languages */}
        {langs.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3 style={goldSectionTitle}>Languages</h3>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "8px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "3px",
                    gap: "4px",
                  }}
                >
                  <span
                    style={{ color: "#E0E0E0", fontSize: "8px", ...wrapStyle }}
                  >
                    {l.name}
                  </span>
                  <span
                    style={{ color: goldDim, fontSize: "7px", flexShrink: 0 }}
                  >
                    {l.level}
                  </span>
                </div>
                <div
                  style={{
                    background: "#3A3A3A",
                    height: "4px",
                    borderRadius: "2px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      background: `linear-gradient(to right, ${goldDim}, ${gold})`,
                      height: "100%",
                      width: `${levelPct(l.level)}%`,
                      borderRadius: "2px",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* RIGHT MAIN */}
      <main
        style={{
          width: "65%",
          background: "#FFFFFF",
          padding: "22px 20px",
          boxSizing: "border-box",
          minWidth: 0,
        }}
      >
        {/* About Me */}
        {aboutMe?.trim() && (
          <div style={{ marginBottom: "16px" }}>
            <h3 style={rightSectionTitle}>About Me</h3>
            <p
              style={{
                color: "#555",
                fontSize: "8.5px",
                lineHeight: 1.7,
                ...wrapStyle,
              }}
            >
              {aboutMe}
            </p>
          </div>
        )}

        {/* Work Experience */}
        {workExperience.length > 0 && (
          <div style={{ marginBottom: "16px" }}>
            <h3 style={rightSectionTitle}>Work Experience</h3>
            {workExperience.map((w, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  borderLeft: `3px solid ${gold}`,
                  paddingLeft: "12px",
                  marginBottom: "12px",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "-6px",
                    top: "3px",
                    width: "9px",
                    height: "9px",
                    borderRadius: "50%",
                    background: gold,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      color: black,
                      fontSize: "10px",
                      fontWeight: 700,
                      ...wrapStyle,
                    }}
                  >
                    {w.title}
                  </span>
                  <span
                    style={{
                      color: "#888",
                      fontSize: "7.5px",
                      whiteSpace: "nowrap",
                      background: "#F5F5F5",
                      padding: "2px 6px",
                      borderRadius: "10px",
                      flexShrink: 0,
                    }}
                  >
                    {w.startDate}
                    {w.endDate ? ` – ${w.endDate}` : ""}
                  </span>
                </div>
                <div
                  style={{
                    color: goldDim,
                    fontSize: "8.5px",
                    fontWeight: 600,
                    marginTop: "2px",
                    ...wrapStyle,
                  }}
                >
                  {w.company}
                </div>
                {w.description && (
                  <p
                    style={{
                      color: "#666",
                      fontSize: "8px",
                      lineHeight: 1.6,
                      marginTop: "4px",
                      ...wrapStyle,
                    }}
                  >
                    {w.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {qualifications.length > 0 && (
          <div style={{ marginBottom: "16px" }}>
            <h3 style={rightSectionTitle}>Education</h3>
            {qualifications.map((q, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  borderLeft: `3px solid ${gold}`,
                  paddingLeft: "12px",
                  marginBottom: "10px",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "-6px",
                    top: "3px",
                    width: "9px",
                    height: "9px",
                    borderRadius: "50%",
                    background: gold,
                  }}
                />
                <div
                  style={{
                    color: black,
                    fontSize: "9.5px",
                    fontWeight: 700,
                    ...wrapStyle,
                  }}
                >
                  {q.degree}
                </div>
                <div
                  style={{ color: goldDim, fontSize: "8.5px", ...wrapStyle }}
                >
                  {q.institution}
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    marginTop: "2px",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ color: "#888", fontSize: "7.5px" }}>
                    {q.year}
                  </span>
                  {q.grade && (
                    <span
                      style={{
                        color: "#555",
                        fontSize: "7.5px",
                        fontWeight: 600,
                      }}
                    >
                      Grade: {q.grade}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div style={{ marginBottom: "16px" }}>
            <h3 style={rightSectionTitle}>Projects</h3>
            {projects.map((proj, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  background: "#FAFAFA",
                  border: "1px solid #EBEBEB",
                  borderTop: `2px solid ${gold}`,
                  borderRadius: "4px",
                  padding: "8px 10px",
                  marginBottom: "8px",
                }}
              >
                <div
                  style={{
                    color: black,
                    fontSize: "9px",
                    fontWeight: 700,
                    ...wrapStyle,
                  }}
                >
                  {proj.name}
                </div>
                {proj.technologies && (
                  <div
                    style={{
                      color: goldDim,
                      fontSize: "7.5px",
                      fontStyle: "italic",
                      marginTop: "2px",
                      ...wrapStyle,
                    }}
                  >
                    {proj.technologies}
                  </div>
                )}
                {proj.description && (
                  <p
                    style={{
                      color: "#666",
                      fontSize: "8px",
                      lineHeight: 1.5,
                      marginTop: "3px",
                      ...wrapStyle,
                    }}
                  >
                    {proj.description}
                  </p>
                )}
                {proj.link && (
                  <div
                    style={{
                      color: goldDim,
                      fontSize: "7px",
                      marginTop: "3px",
                      ...wrapStyle,
                    }}
                  >
                    {proj.link}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* References */}
        {refs.length > 0 && (
          <div style={{ marginBottom: "16px" }}>
            <h3 style={rightSectionTitle}>References</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "8px",
              }}
            >
              {refs.map((r, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    padding: "8px",
                    background: "#FFFDF0",
                    borderRadius: "4px",
                    borderLeft: `3px solid ${gold}`,
                  }}
                >
                  <div
                    style={{
                      color: black,
                      fontSize: "9px",
                      fontWeight: 700,
                      ...wrapStyle,
                    }}
                  >
                    {r.name}
                  </div>
                  {r.position && (
                    <div
                      style={{ color: goldDim, fontSize: "8px", ...wrapStyle }}
                    >
                      {r.position}
                    </div>
                  )}
                  {r.company && (
                    <div
                      style={{ color: "#666", fontSize: "7.5px", ...wrapStyle }}
                    >
                      {r.company}
                    </div>
                  )}
                  {r.phone && (
                    <div
                      style={{ color: "#888", fontSize: "7px", ...wrapStyle }}
                    >
                      {r.phone}
                    </div>
                  )}
                  {r.email && (
                    <div
                      style={{ color: "#888", fontSize: "7px", ...wrapStyle }}
                    >
                      {r.email}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
