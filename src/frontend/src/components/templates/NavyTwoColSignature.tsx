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

export default function NavyTwoColSignature({ data, isPrint = false }: Props) {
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

  const navy = "#1B2A4A";
  const navyMid = "#243555";
  const accentBlue = "#4A90D9";
  const accentLight = "#DDEEFF";

  const leftSectionHeader = (label: string) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        marginBottom: "10px",
      }}
    >
      <div
        style={{
          width: "20px",
          height: "2px",
          background: navy,
          flexShrink: 0,
        }}
      />
      <h3
        style={{
          color: navy,
          fontSize: "9px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          margin: 0,
        }}
      >
        {label}
      </h3>
    </div>
  );

  const rightSectionHeader = (label: string) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        marginBottom: "10px",
      }}
    >
      <div
        style={{
          width: "20px",
          height: "2px",
          background: accentBlue,
          flexShrink: 0,
        }}
      />
      <h3
        style={{
          color: navy,
          fontSize: "9px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "1.5px",
          margin: 0,
        }}
      >
        {label}
      </h3>
    </div>
  );

  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#FFFFFF",
        width: "100%",
        minHeight: "100%",
        fontSize: isPrint ? "10px" : "9.5px",
        boxSizing: "border-box",
      }}
    >
      {/* TOP HEADER */}
      <header
        style={{
          background: `linear-gradient(135deg, ${navy} 0%, ${navyMid} 100%)`,
          padding: "18px 24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Profile Photo */}
          <div style={{ flexShrink: 0 }}>
            {profilePictureUrl ? (
              <img
                src={profilePictureUrl}
                alt="Profile"
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: `3px solid ${accentBlue}`,
                  boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
                  display: "block",
                }}
              />
            ) : (
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "rgba(74,144,217,0.25)",
                  border: `3px solid ${accentBlue}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "26px",
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                {(p.name || "?")[0]?.toUpperCase()}
              </div>
            )}
          </div>

          {/* Name */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1
              style={{
                color: "#FFFFFF",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "-0.3px",
                margin: 0,
                ...wrapStyle,
              }}
            >
              {p.name || "Your Name"}
            </h1>
            {p.nationality && (
              <div
                style={{
                  color: accentBlue,
                  fontSize: "10px",
                  fontWeight: 500,
                  marginTop: "3px",
                  fontFamily: "'Segoe UI', Arial, sans-serif",
                  ...wrapStyle,
                }}
              >
                {p.nationality}
              </div>
            )}
          </div>

          {/* Contact right */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              alignItems: "flex-end",
              minWidth: 0,
            }}
          >
            {[
              { icon: "✉", val: p.email },
              { icon: "☎", val: p.phone },
              { icon: "🌍", val: p.nationality },
            ]
              .filter((x) => x.val)
              .map((x, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <span
                  key={i}
                  style={{
                    color: "#B0C8E8",
                    fontSize: "7.5px",
                    fontFamily: "sans-serif",
                    ...wrapStyle,
                    textAlign: "right",
                  }}
                >
                  {x.icon} {x.val}
                </span>
              ))}
          </div>
        </div>
      </header>

      {/* TWO-COLUMN BODY */}
      <div style={{ display: "flex" }}>
        {/* LEFT 38% */}
        <aside
          style={{
            width: "38%",
            background: "#F4F7FB",
            padding: "16px 14px",
            borderRight: `2px solid ${accentLight}`,
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          {/* Education */}
          {qualifications.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              {leftSectionHeader("Education")}
              {qualifications.map((q, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    background: "#FFFFFF",
                    border: `1px solid ${accentLight}`,
                    borderLeft: `3px solid ${navy}`,
                    borderRadius: "4px",
                    padding: "8px 10px",
                    marginBottom: "8px",
                  }}
                >
                  <div
                    style={{
                      color: navy,
                      fontSize: "9px",
                      fontWeight: 700,
                      ...wrapStyle,
                    }}
                  >
                    {q.degree}
                  </div>
                  <div
                    style={{
                      color: accentBlue,
                      fontSize: "8px",
                      marginTop: "2px",
                      ...wrapStyle,
                    }}
                  >
                    {q.institution}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      marginTop: "3px",
                      flexWrap: "wrap",
                    }}
                  >
                    <span style={{ color: "#888", fontSize: "7px" }}>
                      {q.year}
                    </span>
                    {q.grade && (
                      <span
                        style={{
                          color: "#555",
                          fontSize: "7px",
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

          {/* Personal Info */}
          {(p.fatherName || p.cnic || p.dob || p.religion) && (
            <div style={{ marginBottom: "16px" }}>
              {leftSectionHeader("Personal")}
              {[
                { label: "CNIC", val: p.cnic },
                { label: "Date of Birth", val: p.dob },
                { label: "Father's Name", val: p.fatherName },
                { label: "Religion", val: p.religion },
              ]
                .filter((x) => x.val)
                .map((x, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable
                  <div key={i} style={{ marginBottom: "6px" }}>
                    <span
                      style={{
                        color: "#78909C",
                        fontSize: "7px",
                        fontWeight: 600,
                        display: "block",
                      }}
                    >
                      {x.label}
                    </span>
                    <span
                      style={{ color: navy, fontSize: "8px", ...wrapStyle }}
                    >
                      {x.val}
                    </span>
                  </div>
                ))}
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              {leftSectionHeader("Skills")}
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "7px" }}>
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
                      style={{ color: navy, fontSize: "8px", ...wrapStyle }}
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
                              d <= dotLevel(s.level) ? navy : accentLight,
                            border: `1px solid ${navy}`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {langs.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              {leftSectionHeader("Languages")}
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
                      style={{
                        color: navy,
                        fontSize: "8px",
                        fontWeight: 600,
                        ...wrapStyle,
                      }}
                    >
                      {l.name}
                    </span>
                    <span
                      style={{ color: "#888", fontSize: "7px", flexShrink: 0 }}
                    >
                      {l.level}
                    </span>
                  </div>
                  <div
                    style={{
                      background: accentLight,
                      height: "5px",
                      borderRadius: "3px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        background: `linear-gradient(to right, ${navy}, ${accentBlue})`,
                        height: "100%",
                        width: `${levelPct(l.level)}%`,
                        borderRadius: "3px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT 62% */}
        <main
          style={{
            width: "62%",
            background: "#FFFFFF",
            padding: "16px 18px",
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          {/* About Me */}
          {aboutMe?.trim() && (
            <div style={{ marginBottom: "16px" }}>
              {rightSectionHeader("About Me")}
              <p
                style={{
                  color: "#444",
                  fontSize: "8.5px",
                  lineHeight: 1.7,
                  fontFamily: "'Segoe UI', Arial, sans-serif",
                  ...wrapStyle,
                }}
              >
                {aboutMe}
              </p>
            </div>
          )}

          {/* Experience */}
          {workExperience.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              {rightSectionHeader("Experience")}
              {workExperience.map((w, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{ display: "flex", gap: "10px", marginBottom: "12px" }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      flexShrink: 0,
                    }}
                  >
                    <div
                      style={{
                        width: "11px",
                        height: "11px",
                        borderRadius: "50%",
                        background: accentBlue,
                        border: `2px solid ${navy}`,
                        marginTop: "1px",
                        flexShrink: 0,
                      }}
                    />
                    {i < workExperience.length - 1 && (
                      <div
                        style={{
                          width: "2px",
                          flex: 1,
                          background: accentLight,
                          marginTop: "3px",
                          minHeight: "16px",
                        }}
                      />
                    )}
                  </div>
                  <div style={{ paddingBottom: "8px", flex: 1, minWidth: 0 }}>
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
                          color: navy,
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
                          flexShrink: 0,
                        }}
                      >
                        {w.startDate}
                        {w.endDate ? ` – ${w.endDate}` : ""}
                      </span>
                    </div>
                    <div
                      style={{
                        color: accentBlue,
                        fontSize: "8.5px",
                        fontWeight: 500,
                        marginTop: "2px",
                        fontFamily: "sans-serif",
                        ...wrapStyle,
                      }}
                    >
                      {w.company}
                    </div>
                    {w.description && (
                      <p
                        style={{
                          color: "#555",
                          fontSize: "8px",
                          lineHeight: 1.6,
                          marginTop: "4px",
                          fontFamily: "sans-serif",
                          ...wrapStyle,
                        }}
                      >
                        {w.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              {rightSectionHeader("Projects")}
              {projects.map((proj, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    borderLeft: `3px solid ${navy}`,
                    paddingLeft: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <div
                    style={{
                      color: navy,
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
                        color: accentBlue,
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
                        color: "#555",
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
                        color: accentBlue,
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
              {rightSectionHeader("References")}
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
                      background: "#F4F7FB",
                      borderRadius: "4px",
                      borderLeft: `3px solid ${accentBlue}`,
                    }}
                  >
                    <div
                      style={{
                        color: navy,
                        fontSize: "9px",
                        fontWeight: 700,
                        ...wrapStyle,
                      }}
                    >
                      {r.name}
                    </div>
                    {r.position && (
                      <div
                        style={{
                          color: accentBlue,
                          fontSize: "8px",
                          ...wrapStyle,
                        }}
                      >
                        {r.position}
                      </div>
                    )}
                    {r.company && (
                      <div
                        style={{
                          color: "#555",
                          fontSize: "7.5px",
                          ...wrapStyle,
                        }}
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
    </div>
  );
}
