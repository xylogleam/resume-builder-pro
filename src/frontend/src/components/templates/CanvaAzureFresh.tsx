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

export default function CanvaAzureFresh({ data, isPrint = false }: Props) {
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
  const primaryBlue = "#0288D1";
  const darkBlue = "#01579B";
  const lightBlue = "#E1F5FE";

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        fontFamily: "'Segoe UI', 'Inter', Arial, sans-serif",
        background: "#fff",
        minHeight: "100%",
      }}
    >
      {/* HEADER - bright blue with slant effect */}
      <header
        style={{
          background: `linear-gradient(135deg, ${primaryBlue} 0%, ${darkBlue} 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: "200px",
            height: "100%",
            background: "rgba(255,255,255,0.06)",
            clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "18px 24px 18px 24px",
          }}
        >
          <div style={{ flex: 1 }}>
            <h1
              style={{
                fontSize: "22px",
                fontWeight: "800",
                color: "#fff",
                letterSpacing: "0.5px",
                margin: 0,
                lineHeight: 1.2,
              }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            {personalDetails.nationality && (
              <div
                style={{
                  color: lightBlue,
                  fontSize: "9px",
                  marginTop: "4px",
                  fontWeight: "500",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                }}
              >
                {personalDetails.nationality}
              </div>
            )}
          </div>
          {/* Photo */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            {profilePictureUrl ? (
              <img
                src={profilePictureUrl}
                alt="Profile"
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "3px solid #fff",
                  outline: `3px solid ${lightBlue}`,
                }}
              />
            ) : (
              <div
                style={{
                  width: "72px",
                  height: "72px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.2)",
                  border: "3px solid #fff",
                  outline: `3px solid ${lightBlue}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#fff",
                }}
              >
                {(personalDetails.name || "?")[0]?.toUpperCase()}
              </div>
            )}
          </div>
        </div>
        {/* Contact bar */}
        <div
          style={{
            background: darkBlue,
            padding: "6px 24px",
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {personalDetails.email && (
            <span
              style={{
                color: "#fff",
                fontSize: "8px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "9px" }}>✉</span> {personalDetails.email}
            </span>
          )}
          {personalDetails.phone && (
            <span
              style={{
                color: "#fff",
                fontSize: "8px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "9px" }}>📞</span>{" "}
              {personalDetails.phone}
            </span>
          )}
          {personalDetails.cnic && (
            <span
              style={{
                color: "#e0f0ff",
                fontSize: "8px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "9px" }}>🪪</span> {personalDetails.cnic}
            </span>
          )}
          {personalDetails.nationality && (
            <span
              style={{
                color: "#e0f0ff",
                fontSize: "8px",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "9px" }}>🌍</span>{" "}
              {personalDetails.nationality}
            </span>
          )}
        </div>
      </header>

      {/* BODY: Two columns */}
      <div style={{ display: "flex", minHeight: "calc(100% - 130px)" }}>
        {/* LEFT (40%) */}
        <aside
          style={{
            width: "40%",
            background: lightBlue,
            padding: "16px 14px",
            borderRight: "1px solid #b3e5fc",
          }}
        >
          {/* Personal Details */}
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                fontSize: "8px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: darkBlue,
                borderBottom: `2px solid ${primaryBlue}`,
                paddingBottom: "4px",
                marginBottom: "8px",
              }}
            >
              Personal Info
            </h3>
            {personalDetails.dob && (
              <div
                style={{
                  color: "#1a3a5c",
                  fontSize: "8px",
                  marginBottom: "3px",
                }}
              >
                🎂 <strong>DOB:</strong> {personalDetails.dob}
              </div>
            )}
            {personalDetails.fatherName && (
              <div
                style={{
                  color: "#1a3a5c",
                  fontSize: "8px",
                  marginBottom: "3px",
                }}
              >
                👤 <strong>Father:</strong> {personalDetails.fatherName}
              </div>
            )}
            {personalDetails.religion && (
              <div
                style={{
                  color: "#1a3a5c",
                  fontSize: "8px",
                  marginBottom: "3px",
                }}
              >
                ☪ <strong>Religion:</strong> {personalDetails.religion}
              </div>
            )}
          </div>

          {/* Education Timeline */}
          {qualifications.length > 0 && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  color: darkBlue,
                  borderBottom: `2px solid ${primaryBlue}`,
                  paddingBottom: "4px",
                  marginBottom: "8px",
                }}
              >
                Education
              </h3>
              {qualifications.map((q, i) => (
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
                      top: "3px",
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: primaryBlue,
                      border: "2px solid #fff",
                      boxShadow: `0 0 0 2px ${primaryBlue}`,
                    }}
                  />
                  {i < qualifications.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        left: "3px",
                        top: "11px",
                        width: "2px",
                        height: "calc(100% + 2px)",
                        background: "#b3e5fc",
                      }}
                    />
                  )}
                  <div
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: darkBlue,
                    }}
                  >
                    {q.degree}
                  </div>
                  <div style={{ fontSize: "8px", color: primaryBlue }}>
                    {q.institution}
                  </div>
                  <div style={{ fontSize: "7px", color: "#607D8B" }}>
                    {q.year}
                    {q.grade ? ` • ${q.grade}` : ""}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  color: darkBlue,
                  borderBottom: `2px solid ${primaryBlue}`,
                  paddingBottom: "4px",
                  marginBottom: "8px",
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
                    }}
                  >
                    <span
                      style={{
                        fontSize: "8px",
                        color: "#1a3a5c",
                        fontWeight: "600",
                      }}
                    >
                      {s.name}
                    </span>
                    <span style={{ fontSize: "7px", color: "#607D8B" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "5px",
                      background: "#b3e5fc",
                      borderRadius: "3px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${levelToPercent(s.level)}%`,
                        background: `linear-gradient(90deg, ${primaryBlue}, ${darkBlue})`,
                        borderRadius: "3px",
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
                  letterSpacing: "1.5px",
                  color: darkBlue,
                  borderBottom: `2px solid ${primaryBlue}`,
                  paddingBottom: "4px",
                  marginBottom: "8px",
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
                    }}
                  >
                    <span
                      style={{
                        fontSize: "8px",
                        color: "#1a3a5c",
                        fontWeight: "600",
                      }}
                    >
                      {l.name}
                    </span>
                    <span style={{ fontSize: "7px", color: "#607D8B" }}>
                      {l.level}
                    </span>
                  </div>
                  <div
                    style={{
                      height: "5px",
                      background: "#b3e5fc",
                      borderRadius: "3px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${levelToPercent(l.level)}%`,
                        background: `linear-gradient(90deg, ${primaryBlue}, ${darkBlue})`,
                        borderRadius: "3px",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT (60%) */}
        <main style={{ flex: 1, padding: "16px 18px", background: "#fff" }}>
          {/* Profile Summary */}
          {(aboutMe?.trim() ||
            (data as ResumeData & { profileSummary?: string })
              .profileSummary) && (
            <div
              style={{
                marginBottom: "14px",
                borderLeft: `3px solid ${primaryBlue}`,
                paddingLeft: "10px",
              }}
            >
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  color: darkBlue,
                  marginBottom: "6px",
                }}
              >
                Profile Summary
              </h3>
              <p
                style={{ fontSize: "8px", color: "#37474F", lineHeight: "1.6" }}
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
                  letterSpacing: "1.5px",
                  color: darkBlue,
                  borderBottom: `2px solid ${primaryBlue}`,
                  paddingBottom: "4px",
                  marginBottom: "10px",
                }}
              >
                Work Experience
              </h3>
              {workExperience.map((w, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  style={{
                    marginBottom: "10px",
                    paddingLeft: "12px",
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
                      background: primaryBlue,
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
                        background: "#b3e5fc",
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
                        color: darkBlue,
                      }}
                    >
                      {w.title}
                    </span>
                    <span
                      style={{
                        fontSize: "7px",
                        color: "#90A4AE",
                        whiteSpace: "nowrap",
                        marginLeft: "8px",
                      }}
                    >
                      {w.startDate}
                      {w.endDate ? ` – ${w.endDate}` : ""}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: "8px",
                      color: primaryBlue,
                      fontWeight: "500",
                    }}
                  >
                    {w.company}
                  </div>
                  {w.description && (
                    <p
                      style={{
                        fontSize: "8px",
                        color: "#546E7A",
                        marginTop: "3px",
                        lineHeight: "1.5",
                      }}
                    >
                      {w.description}
                    </p>
                  )}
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
                  letterSpacing: "1.5px",
                  color: darkBlue,
                  borderBottom: `2px solid ${primaryBlue}`,
                  paddingBottom: "4px",
                  marginBottom: "8px",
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
                    background: lightBlue,
                    borderRadius: "6px",
                    borderLeft: `3px solid ${primaryBlue}`,
                  }}
                >
                  <div
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: darkBlue,
                    }}
                  >
                    {p.name}
                  </div>
                  {p.technologies && (
                    <div
                      style={{
                        fontSize: "7px",
                        color: primaryBlue,
                        marginTop: "2px",
                      }}
                    >
                      {p.technologies}
                    </div>
                  )}
                  {p.description && (
                    <p
                      style={{
                        fontSize: "8px",
                        color: "#546E7A",
                        marginTop: "3px",
                        lineHeight: "1.5",
                      }}
                    >
                      {p.description}
                    </p>
                  )}
                  {p.link && (
                    <a
                      href={p.link}
                      style={{ fontSize: "7px", color: primaryBlue }}
                    >
                      {p.link}
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
          {refs.length > 0 && (
            <div style={{ marginBottom: "14px" }}>
              <h3
                style={{
                  fontSize: "8px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  color: "#01579B",
                  borderBottom: "2px solid #0288D1",
                  paddingBottom: "4px",
                  marginBottom: "8px",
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
                      background: "#E1F5FE",
                      borderRadius: "6px",
                      borderLeft: "3px solid #0288D1",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "9px",
                        fontWeight: "700",
                        color: "#01579B",
                        wordBreak: "break-word",
                      }}
                    >
                      {ref.name}
                    </div>
                    {ref.position && (
                      <div
                        style={{
                          fontSize: "8px",
                          color: "#0288D1",
                          wordBreak: "break-word",
                        }}
                      >
                        {ref.position}
                      </div>
                    )}
                    {ref.company && (
                      <div
                        style={{
                          fontSize: "7.5px",
                          color: "#546E7A",
                          wordBreak: "break-word",
                        }}
                      >
                        {ref.company}
                      </div>
                    )}
                    {ref.phone && (
                      <div
                        style={{
                          fontSize: "7px",
                          color: "#607D8B",
                          wordBreak: "break-word",
                        }}
                      >
                        {ref.phone}
                      </div>
                    )}
                    {ref.email && (
                      <div
                        style={{
                          fontSize: "7px",
                          color: "#607D8B",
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
