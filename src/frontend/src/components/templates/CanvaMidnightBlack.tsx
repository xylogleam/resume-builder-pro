import type { Language, Reference, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

const levelToPercent = (level: string): number => {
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

export default function CanvaMidnightBlack({ data, isPrint = false }: Props) {
  const {
    personalDetails,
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
  const base = isPrint ? "text-[9px]" : "text-[8px] sm:text-[9px]";
  const nearBlack = "#0D0D0D";
  const darkGray = "#1A1A1A";
  const midGray = "#252525";
  const lightGray = "#2E2E2E";
  const gold = "#C0A060";
  const goldLight = "#D4B87A";
  const goldBorder = "3px solid #C0A060";
  const goldBorderThin = "1px solid #C0A060";
  const staticBorderThin = "1px solid #2A2A2A";
  const staticBorderDark = "1px solid #333";
  const goldGlow = "0 0 20px rgba(192,160,96,0.3)";
  const goldGradient = "linear-gradient(90deg, #C0A060, #D4B87A)";
  const goldFadeGradient =
    "linear-gradient(90deg, transparent, #C0A060, transparent)";

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: nearBlack,
        color: "#E0E0E0",
        minHeight: "100%",
      }}
    >
      {/* TOP HEADER */}
      <header
        style={{
          background: darkGray,
          padding: "20px 28px 14px",
          textAlign: "center",
          borderBottom: goldBorderThin,
        }}
      >
        <h1
          style={{
            fontSize: "26px",
            fontWeight: "700",
            color: gold,
            letterSpacing: "3px",
            margin: 0,
            fontFamily: "'Georgia', serif",
          }}
        >
          {personalDetails.name || "Your Name"}
        </h1>
        {/* Gold rule */}
        <div
          style={{
            height: "1px",
            background: goldFadeGradient,
            margin: "8px auto",
            width: "60%",
            maxWidth: "260px",
          }}
        />
        {personalDetails.nationality && (
          <div
            style={{
              fontSize: "9px",
              color: "#B0B0B0",
              letterSpacing: "3px",
              textTransform: "uppercase",
              fontFamily: "'Segoe UI', sans-serif",
            }}
          >
            {personalDetails.nationality}
          </div>
        )}
        {/* Contact inline */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "18px",
            marginTop: "10px",
            flexWrap: "wrap",
          }}
        >
          {personalDetails.email && (
            <span
              style={{
                color: "#909090",
                fontSize: "8px",
                fontFamily: "'Segoe UI', sans-serif",
              }}
            >
              ✉ {personalDetails.email}
            </span>
          )}
          {personalDetails.phone && (
            <span
              style={{
                color: "#909090",
                fontSize: "8px",
                fontFamily: "'Segoe UI', sans-serif",
              }}
            >
              📞 {personalDetails.phone}
            </span>
          )}
          {personalDetails.cnic && (
            <span
              style={{
                color: "#707070",
                fontSize: "8px",
                fontFamily: "'Segoe UI', sans-serif",
              }}
            >
              🪪 {personalDetails.cnic}
            </span>
          )}
          {personalDetails.nationality && (
            <span
              style={{
                color: "#707070",
                fontSize: "8px",
                fontFamily: "'Segoe UI', sans-serif",
              }}
            >
              🌍 {personalDetails.nationality}
            </span>
          )}
        </div>
      </header>

      {/* BODY: Two columns */}
      <div style={{ display: "flex", minHeight: "calc(100% - 120px)" }}>
        {/* LEFT (36%) */}
        <aside
          style={{
            width: "36%",
            background: darkGray,
            padding: "16px 14px",
            borderRight: staticBorderThin,
          }}
        >
          {/* Photo */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "14px",
            }}
          >
            {profilePictureUrl ? (
              <img
                src={profilePictureUrl}
                alt="Profile"
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: goldBorder,
                  boxShadow: goldGlow,
                }}
              />
            ) : (
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: midGray,
                  border: goldBorder,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: gold,
                  boxShadow: goldGlow,
                }}
              >
                {(personalDetails.name || "?")[0]?.toUpperCase()}
              </div>
            )}
          </div>

          {/* Personal Details */}
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                fontSize: "8px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "2px",
                color: gold,
                borderBottom: goldBorderThin,
                paddingBottom: "4px",
                marginBottom: "8px",
                fontFamily: "'Segoe UI', sans-serif",
              }}
            >
              Personal
            </h3>
            {personalDetails.dob && (
              <div
                style={{
                  color: "#A0A0A0",
                  fontSize: "8px",
                  marginBottom: "4px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                🎂 {personalDetails.dob}
              </div>
            )}
            {personalDetails.fatherName && (
              <div
                style={{
                  color: "#A0A0A0",
                  fontSize: "8px",
                  marginBottom: "4px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                👤 {personalDetails.fatherName}
              </div>
            )}
            {personalDetails.religion && (
              <div
                style={{
                  color: "#A0A0A0",
                  fontSize: "8px",
                  marginBottom: "4px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                ☪ {personalDetails.religion}
              </div>
            )}
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: gold,
                  borderBottom: goldBorderThin,
                  paddingBottom: "4px",
                  marginBottom: "8px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                Skills
              </h3>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "6px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "2px",
                      fontFamily: "'Segoe UI', sans-serif",
                    }}
                  >
                    <span style={{ fontSize: "8px", color: "#D0D0D0" }}>
                      {s.name}
                    </span>
                    <span style={{ fontSize: "7px", color: "#707070" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "4px",
                      background: "#2A2A2A",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${levelToPercent(s.level)}%`,
                        background: goldGradient,
                        borderRadius: "2px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {langs.length > 0 && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: gold,
                  borderBottom: goldBorderThin,
                  paddingBottom: "4px",
                  marginBottom: "8px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                Languages
              </h3>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "6px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "2px",
                      fontFamily: "'Segoe UI', sans-serif",
                    }}
                  >
                    <span style={{ fontSize: "8px", color: "#D0D0D0" }}>
                      {l.name}
                    </span>
                    <span style={{ fontSize: "7px", color: "#707070" }}>
                      {l.level}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "4px",
                      background: "#2A2A2A",
                      borderRadius: "2px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${levelToPercent(l.level)}%`,
                        background: goldGradient,
                        borderRadius: "2px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT (64%) */}
        <main style={{ flex: 1, background: midGray, padding: "16px 18px" }}>
          {/* Profile Summary */}
          {(aboutMe?.trim() ||
            (data as ResumeData & { profileSummary?: string })
              .profileSummary) && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: gold,
                  borderBottom: staticBorderDark,
                  paddingBottom: "4px",
                  marginBottom: "8px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                Profile
              </h3>
              <p
                style={{
                  fontSize: "8px",
                  color: "#A0A0A0",
                  lineHeight: "1.7",
                  fontStyle: "italic",
                  fontFamily: "'Georgia', serif",
                }}
              >
                {aboutMe?.trim() ||
                  (data as ResumeData & { profileSummary?: string })
                    .profileSummary}
              </p>
            </div>
          )}

          {/* Work Experience */}
          {workExperience.length > 0 && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: gold,
                  borderBottom: staticBorderDark,
                  paddingBottom: "4px",
                  marginBottom: "10px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                Experience
              </h3>
              {workExperience.map((w, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    marginBottom: "10px",
                    paddingLeft: "14px",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: "4px",
                      width: "7px",
                      height: "7px",
                      borderRadius: "50%",
                      background: gold,
                    }}
                  />
                  {i < workExperience.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        left: "3px",
                        top: "11px",
                        width: "1px",
                        height: "calc(100% + 4px)",
                        background: "#333",
                      }}
                    />
                  )}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "9px",
                        fontWeight: "700",
                        color: goldLight,
                        fontFamily: "'Georgia', serif",
                      }}
                    >
                      {w.title}
                    </span>
                    <span
                      style={{
                        fontSize: "7px",
                        color: "#606060",
                        whiteSpace: "nowrap",
                        marginLeft: "8px",
                        fontFamily: "'Segoe UI', sans-serif",
                      }}
                    >
                      {w.startDate}
                      {w.endDate ? ` – ${w.endDate}` : ""}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: "8px",
                      color: "#808080",
                      fontFamily: "'Segoe UI', sans-serif",
                    }}
                  >
                    {w.company}
                  </div>
                  {w.description && (
                    <p
                      style={{
                        fontSize: "8px",
                        color: "#909090",
                        marginTop: "3px",
                        lineHeight: "1.5",
                        fontFamily: "'Segoe UI', sans-serif",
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
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: gold,
                  borderBottom: staticBorderDark,
                  paddingBottom: "4px",
                  marginBottom: "8px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                Education
              </h3>
              {qualifications.map((q, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    marginBottom: "8px",
                    padding: "8px 10px",
                    background: lightGray,
                    borderRadius: "4px",
                    borderLeft: "2px solid #C0A060",
                  }}
                >
                  <div
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: goldLight,
                      fontFamily: "'Georgia', serif",
                    }}
                  >
                    {q.degree}
                  </div>
                  <div
                    style={{
                      fontSize: "8px",
                      color: "#909090",
                      fontFamily: "'Segoe UI', sans-serif",
                    }}
                  >
                    {q.institution}
                  </div>
                  <div
                    style={{
                      fontSize: "7px",
                      color: "#606060",
                      fontFamily: "'Segoe UI', sans-serif",
                    }}
                  >
                    {q.year}
                    {q.grade ? ` • ${q.grade}` : ""}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: gold,
                  borderBottom: staticBorderDark,
                  paddingBottom: "4px",
                  marginBottom: "8px",
                  fontFamily: "'Segoe UI', sans-serif",
                }}
              >
                Projects
              </h3>
              {projects.map((p, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    marginBottom: "8px",
                    padding: "8px 10px",
                    background: lightGray,
                    borderRadius: "4px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: goldLight,
                      fontFamily: "'Georgia', serif",
                    }}
                  >
                    {p.name}
                  </div>
                  {p.technologies && (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "3px",
                        marginTop: "3px",
                      }}
                    >
                      {p.technologies.split(",").map((t, j) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: stable
                        <span
                          key={j}
                          style={{
                            fontSize: "7px",
                            background: darkGray,
                            color: gold,
                            padding: "1px 5px",
                            borderRadius: "3px",
                            border: "1px solid #333",
                            fontFamily: "'Segoe UI', sans-serif",
                          }}
                        >
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  {p.description && (
                    <p
                      style={{
                        fontSize: "8px",
                        color: "#808080",
                        marginTop: "3px",
                        lineHeight: "1.5",
                        fontFamily: "'Segoe UI', sans-serif",
                      }}
                    >
                      {p.description}
                    </p>
                  )}
                  {p.link && (
                    <a
                      href={p.link}
                      style={{
                        fontSize: "7px",
                        color: gold,
                        fontFamily: "'Segoe UI', sans-serif",
                      }}
                    >
                      {p.link}
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
          {refs.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: "#C0A060",
                  borderBottom: "1px solid #C0A060",
                  paddingBottom: "4px",
                  marginBottom: "10px",
                }}
              >
                References
              </h3>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "8px",
                }}
              >
                {refs.map((ref, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable
                  <div
                    key={i}
                    style={{
                      padding: "8px",
                      background: "#1A1A1A",
                      borderRadius: "4px",
                      border: "1px solid #C0A060",
                    }}
                  >
                    <div
                      style={{
                        color: "#C0A060",
                        fontSize: "9px",
                        fontWeight: 700,
                        wordBreak: "break-word",
                      }}
                    >
                      {ref.name}
                    </div>
                    {ref.position && (
                      <div
                        style={{
                          color: "#D4B87A",
                          fontSize: "8px",
                          wordBreak: "break-word",
                        }}
                      >
                        {ref.position}
                      </div>
                    )}
                    {ref.company && (
                      <div
                        style={{
                          color: "#9ca3af",
                          fontSize: "7.5px",
                          wordBreak: "break-word",
                        }}
                      >
                        {ref.company}
                      </div>
                    )}
                    {ref.phone && (
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "7px",
                          wordBreak: "break-word",
                        }}
                      >
                        {ref.phone}
                      </div>
                    )}
                    {ref.email && (
                      <div
                        style={{
                          color: "#6b7280",
                          fontSize: "7px",
                          wordBreak: "break-word",
                        }}
                      >
                        {ref.email}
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
