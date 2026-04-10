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

const wrapStyle: React.CSSProperties = {
  wordBreak: "break-word",
  overflowWrap: "break-word",
};

export default function BlueWaveSignature({ data, isPrint = false }: Props) {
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

  const blue1 = "#1565C0";
  const blue2 = "#2196F3";
  const blueLight = "#E8F4FD";
  const blueMid = "#BBDEFB";

  const sectionTitle: React.CSSProperties = {
    color: blue1,
    fontSize: "8px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    borderLeft: `3px solid ${blue2}`,
    paddingLeft: "7px",
    marginBottom: "8px",
    ...wrapStyle,
  };

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
        background: "#FAFCFF",
        width: "100%",
        minHeight: "100%",
        fontSize: isPrint ? "10px" : "9.5px",
        boxSizing: "border-box",
      }}
    >
      {/* HEADER with wave clip */}
      <header
        style={{
          background: `linear-gradient(135deg, ${blue1} 0%, ${blue2} 60%, #42A5F5 100%)`,
          padding: "24px 28px 48px 28px",
          position: "relative",
          clipPath: "ellipse(110% 100% at 50% 0%)",
          marginBottom: "-24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div style={{ flex: 1, minWidth: 0, ...wrapStyle }}>
            <h1
              style={{
                color: "#fff",
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "-0.5px",
                margin: 0,
                lineHeight: 1.1,
                textShadow: "0 2px 8px rgba(0,0,0,0.2)",
                ...wrapStyle,
              }}
            >
              {p.name || "Your Name"}
            </h1>
            {p.nationality && (
              <div
                style={{
                  color: "#BBDEFB",
                  fontSize: "10px",
                  fontWeight: 500,
                  marginTop: "4px",
                  letterSpacing: "0.5px",
                  ...wrapStyle,
                }}
              >
                {p.nationality}
              </div>
            )}
          </div>
          {/* Profile photo */}
          <div style={{ flexShrink: 0 }}>
            {profilePictureUrl ? (
              <img
                src={profilePictureUrl}
                alt="Profile"
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "4px solid rgba(255,255,255,0.6)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
                  display: "block",
                }}
              />
            ) : (
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                  border: "4px solid rgba(255,255,255,0.5)",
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
        </div>
      </header>

      {/* Contact bar */}
      <div
        style={{
          background: "#1976D2",
          padding: "8px 28px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          alignItems: "center",
        }}
      >
        {[
          { icon: "✉", val: p.email },
          { icon: "☎", val: p.phone },
          { icon: "🌍", val: p.nationality },
          { icon: "🪪", val: p.cnic },
          { icon: "🎂", val: p.dob },
        ]
          .filter((x) => x.val)
          .map((x, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <span
              key={i}
              style={{
                color: "#E3F2FD",
                fontSize: "8px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                ...wrapStyle,
              }}
            >
              <span style={{ color: "#90CAF9", flexShrink: 0 }}>{x.icon}</span>
              <span style={{ ...wrapStyle }}>{x.val}</span>
            </span>
          ))}
      </div>

      {/* Two-column body */}
      <div style={{ display: "flex", gap: "0" }}>
        {/* LEFT column 38% */}
        <div
          style={{
            width: "38%",
            background: blueLight,
            padding: "20px 14px",
            borderRight: `1px solid ${blueMid}`,
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          {/* About Me */}
          {aboutMe?.trim() && (
            <div style={{ marginBottom: "16px" }}>
              <h3 style={sectionTitle}>About Me</h3>
              <p
                style={{
                  color: "#37474F",
                  fontSize: "8px",
                  lineHeight: 1.6,
                  ...wrapStyle,
                }}
              >
                {aboutMe}
              </p>
            </div>
          )}

          {/* Personal Info */}
          {(p.fatherName || p.religion || p.cnic || p.dob) && (
            <div style={{ marginBottom: "16px" }}>
              <h3 style={sectionTitle}>Personal Info</h3>
              {[
                { label: "Father's Name", val: p.fatherName },
                { label: "CNIC", val: p.cnic },
                { label: "Date of Birth", val: p.dob },
                { label: "Religion", val: p.religion },
              ]
                .filter((x) => x.val)
                .map((x, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable
                  <div key={i} style={{ marginBottom: "5px" }}>
                    <span
                      style={{
                        color: "#78909C",
                        fontSize: "7px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        display: "block",
                      }}
                    >
                      {x.label}
                    </span>
                    <div
                      style={{
                        color: "#263238",
                        fontSize: "8px",
                        ...wrapStyle,
                      }}
                    >
                      {x.val}
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* Education */}
          {qualifications.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h3 style={sectionTitle}>Education</h3>
              {qualifications.map((q, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{ display: "flex", gap: "8px", marginBottom: "10px" }}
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
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: blue2,
                        border: `2px solid ${blue1}`,
                        marginTop: "2px",
                        flexShrink: 0,
                      }}
                    />
                    {i < qualifications.length - 1 && (
                      <div
                        style={{
                          width: "2px",
                          flex: 1,
                          background: blueMid,
                          marginTop: "3px",
                          minHeight: "16px",
                        }}
                      />
                    )}
                  </div>
                  <div
                    style={{ paddingBottom: "6px", minWidth: 0, ...wrapStyle }}
                  >
                    <div
                      style={{
                        color: "#1A237E",
                        fontSize: "9px",
                        fontWeight: 700,
                        ...wrapStyle,
                      }}
                    >
                      {q.degree}
                    </div>
                    <div
                      style={{ color: blue2, fontSize: "8px", ...wrapStyle }}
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
                      <span style={{ color: "#78909C", fontSize: "7px" }}>
                        {q.year}
                      </span>
                      {q.grade && (
                        <span
                          style={{
                            color: "#546E7A",
                            fontSize: "7px",
                            fontWeight: 600,
                          }}
                        >
                          Grade: {q.grade}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {langs.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h3 style={sectionTitle}>Languages</h3>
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
                        color: "#263238",
                        fontSize: "8px",
                        fontWeight: 600,
                        ...wrapStyle,
                      }}
                    >
                      {l.name}
                    </span>
                    <span
                      style={{
                        color: "#78909C",
                        fontSize: "7px",
                        flexShrink: 0,
                      }}
                    >
                      {l.level}
                    </span>
                  </div>
                  <div
                    style={{
                      background: blueMid,
                      height: "5px",
                      borderRadius: "3px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        background: `linear-gradient(to right, ${blue1}, ${blue2})`,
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
        </div>

        {/* RIGHT column 62% */}
        <div
          style={{
            width: "62%",
            background: "#fff",
            padding: "20px 18px",
            boxSizing: "border-box",
            minWidth: 0,
          }}
        >
          {/* Work Experience */}
          {workExperience.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h3 style={sectionTitle}>Work Experience</h3>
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
                        width: "10px",
                        height: "10px",
                        borderRadius: "50%",
                        background: blue2,
                        border: `2px solid ${blue1}`,
                        marginTop: "2px",
                        flexShrink: 0,
                        boxShadow: `0 0 0 3px ${blueLight}`,
                      }}
                    />
                    {i < workExperience.length - 1 && (
                      <div
                        style={{
                          width: "2px",
                          flex: 1,
                          background: `linear-gradient(to bottom, ${blue2}, ${blueMid})`,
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
                          color: "#1A237E",
                          fontSize: "10px",
                          fontWeight: 700,
                          ...wrapStyle,
                        }}
                      >
                        {w.title}
                      </span>
                      <span
                        style={{
                          color: "#78909C",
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
                        color: blue2,
                        fontSize: "8.5px",
                        fontWeight: 500,
                        marginTop: "2px",
                        ...wrapStyle,
                      }}
                    >
                      {w.company}
                    </div>
                    {w.description && (
                      <p
                        style={{
                          color: "#546E7A",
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
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h3 style={sectionTitle}>Skills</h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "6px 14px",
                }}
              >
                {skills.map((s, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable
                  <div key={i}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "2px",
                        gap: "4px",
                      }}
                    >
                      <span
                        style={{
                          color: "#263238",
                          fontSize: "8px",
                          fontWeight: 600,
                          ...wrapStyle,
                        }}
                      >
                        {s.name}
                      </span>
                      <span
                        style={{
                          color: "#78909C",
                          fontSize: "7px",
                          flexShrink: 0,
                        }}
                      >
                        {s.level}
                      </span>
                    </div>
                    <div
                      style={{
                        background: "#E3F2FD",
                        height: "4px",
                        borderRadius: "2px",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          background: `linear-gradient(to right, ${blue1}, ${blue2})`,
                          height: "100%",
                          width: `${levelPct(s.level)}%`,
                          borderRadius: "2px",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h3 style={sectionTitle}>Projects</h3>
              {projects.map((proj, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    background: blueLight,
                    border: `1px solid ${blueMid}`,
                    borderLeft: `3px solid ${blue2}`,
                    borderRadius: "4px",
                    padding: "8px 10px",
                    marginBottom: "8px",
                  }}
                >
                  <div
                    style={{
                      color: "#1A237E",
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
                        color: blue2,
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
                        color: "#546E7A",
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
                        color: blue2,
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
              <h3 style={sectionTitle}>References</h3>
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
                      background: blueLight,
                      borderRadius: "4px",
                      borderLeft: `3px solid ${blue2}`,
                    }}
                  >
                    <div
                      style={{
                        color: "#1A237E",
                        fontSize: "9px",
                        fontWeight: 700,
                        ...wrapStyle,
                      }}
                    >
                      {r.name}
                    </div>
                    {r.position && (
                      <div
                        style={{ color: blue2, fontSize: "8px", ...wrapStyle }}
                      >
                        {r.position}
                      </div>
                    )}
                    {r.company && (
                      <div
                        style={{
                          color: "#546E7A",
                          fontSize: "7.5px",
                          ...wrapStyle,
                        }}
                      >
                        {r.company}
                      </div>
                    )}
                    {r.phone && (
                      <div
                        style={{
                          color: "#78909C",
                          fontSize: "7px",
                          ...wrapStyle,
                        }}
                      >
                        {r.phone}
                      </div>
                    )}
                    {r.email && (
                      <div
                        style={{
                          color: "#78909C",
                          fontSize: "7px",
                          ...wrapStyle,
                        }}
                      >
                        {r.email}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
