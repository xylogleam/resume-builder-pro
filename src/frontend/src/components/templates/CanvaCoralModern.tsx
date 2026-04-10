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

export default function CanvaCoralModern({ data, isPrint = false }: Props) {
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
  const coral = "#E91E63";
  const coralDark = "#C2185B";
  const lightPink = "#FCE4EC";
  const darkSlate = "#37474F";
  const midSlate = "#546E7A";

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        fontFamily: "'Segoe UI', 'Inter', Arial, sans-serif",
        background: "#fff",
        display: "flex",
        minHeight: "100%",
      }}
    >
      {/* LEFT SIDEBAR (33%) */}
      <aside
        style={{
          width: "33%",
          background: `linear-gradient(160deg, ${coral} 0%, ${coralDark} 100%)`,
          padding: "20px 14px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {/* Photo */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid #fff",
                boxShadow: "0 4px 16px rgba(0,0,0,0.25)",
              }}
            />
          ) : (
            <div
              style={{
                width: "76px",
                height: "76px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                border: "4px solid #fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: "bold",
                color: "#fff",
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            style={{
              fontSize: "13px",
              fontWeight: "800",
              color: "#fff",
              textAlign: "center",
              marginTop: "10px",
              lineHeight: 1.25,
            }}
          >
            {personalDetails.name || "Your Name"}
          </h1>
          {personalDetails.nationality && (
            <div
              style={{
                fontSize: "8px",
                color: "rgba(255,255,255,0.85)",
                textAlign: "center",
                marginTop: "3px",
                letterSpacing: "0.8px",
              }}
            >
              {personalDetails.nationality}
            </div>
          )}
        </div>

        {/* Underline divider */}
        <div
          style={{
            height: "2px",
            background: "rgba(255,255,255,0.35)",
            borderRadius: "1px",
          }}
        />

        {/* Contact */}
        <div>
          <h3
            style={{
              fontSize: "8px",
              fontWeight: "700",
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              marginBottom: "7px",
              borderBottom: "1px solid rgba(255,255,255,0.35)",
              paddingBottom: "4px",
            }}
          >
            Contact
          </h3>
          {personalDetails.email && (
            <div
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "8px",
                marginBottom: "4px",
                display: "flex",
                gap: "5px",
              }}
            >
              <span>✉</span>
              <span style={{ wordBreak: "break-all" }}>
                {personalDetails.email}
              </span>
            </div>
          )}
          {personalDetails.phone && (
            <div
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "8px",
                marginBottom: "4px",
                display: "flex",
                gap: "5px",
              }}
            >
              <span>📞</span>
              <span>{personalDetails.phone}</span>
            </div>
          )}
          {personalDetails.cnic && (
            <div
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: "8px",
                marginBottom: "4px",
                display: "flex",
                gap: "5px",
              }}
            >
              <span>🪪</span>
              <span>{personalDetails.cnic}</span>
            </div>
          )}
        </div>

        {/* Personal Info */}
        <div>
          <h3
            style={{
              fontSize: "8px",
              fontWeight: "700",
              color: "#fff",
              textTransform: "uppercase",
              letterSpacing: "1.5px",
              marginBottom: "7px",
              borderBottom: "1px solid rgba(255,255,255,0.35)",
              paddingBottom: "4px",
            }}
          >
            Personal
          </h3>
          {personalDetails.dob && (
            <div
              style={{
                color: "rgba(255,255,255,0.8)",
                fontSize: "8px",
                marginBottom: "4px",
                display: "flex",
                gap: "5px",
              }}
            >
              <span>🎂</span>
              <span>{personalDetails.dob}</span>
            </div>
          )}
          {personalDetails.fatherName && (
            <div
              style={{
                color: "rgba(255,255,255,0.8)",
                fontSize: "8px",
                marginBottom: "4px",
                display: "flex",
                gap: "5px",
              }}
            >
              <span>👤</span>
              <span>{personalDetails.fatherName}</span>
            </div>
          )}
          {personalDetails.religion && (
            <div
              style={{
                color: "rgba(255,255,255,0.8)",
                fontSize: "8px",
                marginBottom: "4px",
                display: "flex",
                gap: "5px",
              }}
            >
              <span>☪</span>
              <span>{personalDetails.religion}</span>
            </div>
          )}
          {personalDetails.nationality && (
            <div
              style={{
                color: "rgba(255,255,255,0.8)",
                fontSize: "8px",
                marginBottom: "4px",
                display: "flex",
                gap: "5px",
              }}
            >
              <span>🌍</span>
              <span>{personalDetails.nationality}</span>
            </div>
          )}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div>
            <h3
              style={{
                fontSize: "8px",
                fontWeight: "700",
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                marginBottom: "7px",
                borderBottom: "1px solid rgba(255,255,255,0.35)",
                paddingBottom: "4px",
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
                      color: "#fff",
                      fontWeight: "500",
                    }}
                  >
                    {s.name}
                  </span>
                  <span
                    style={{ fontSize: "7px", color: "rgba(255,255,255,0.65)" }}
                  >
                    {s.level}
                  </span>
                </div>
                <div
                  style={{
                    height: "5px",
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "3px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${levelToPercent(s.level)}%`,
                      background: "#fff",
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
          <div>
            <h3
              style={{
                fontSize: "8px",
                fontWeight: "700",
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                marginBottom: "7px",
                borderBottom: "1px solid rgba(255,255,255,0.35)",
                paddingBottom: "4px",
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
                      color: "#fff",
                      fontWeight: "500",
                    }}
                  >
                    {l.name}
                  </span>
                  <span
                    style={{ fontSize: "7px", color: "rgba(255,255,255,0.65)" }}
                  >
                    {l.level}
                  </span>
                </div>
                <div
                  style={{
                    height: "5px",
                    background: "rgba(255,255,255,0.2)",
                    borderRadius: "3px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${levelToPercent(l.level)}%`,
                      background: "#fff",
                      borderRadius: "3px",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* RIGHT MAIN (67%) */}
      <main style={{ flex: 1, background: "#fff", padding: "20px 18px" }}>
        {/* Profile Summary */}
        {(aboutMe?.trim() ||
          (data as ResumeData & { profileSummary?: string })
            .profileSummary) && (
          <div
            style={{
              marginBottom: "14px",
              background: lightPink,
              borderRadius: "8px",
              padding: "10px 12px",
            }}
          >
            <h3
              style={{
                fontSize: "8px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: coral,
                marginBottom: "5px",
              }}
            >
              Profile Summary
            </h3>
            <p style={{ fontSize: "8px", color: darkSlate, lineHeight: "1.6" }}>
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
                fontSize: "9px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: coral,
                borderBottom: `2px solid ${lightPink}`,
                paddingBottom: "5px",
                marginBottom: "10px",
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
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: coral,
                  }}
                />
                {i < workExperience.length - 1 && (
                  <div
                    style={{
                      position: "absolute",
                      left: "3px",
                      top: "12px",
                      width: "2px",
                      height: "calc(100% + 2px)",
                      background: lightPink,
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
                      color: darkSlate,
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
                  style={{ fontSize: "8px", color: coral, fontWeight: "600" }}
                >
                  {w.company}
                </div>
                {w.description && (
                  <p
                    style={{
                      fontSize: "8px",
                      color: midSlate,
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

        {/* Education */}
        {qualifications.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                fontSize: "9px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: coral,
                borderBottom: `2px solid ${lightPink}`,
                paddingBottom: "5px",
                marginBottom: "10px",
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
                  background: "#FAFAFA",
                  borderRadius: "6px",
                  borderLeft: `3px solid ${coral}`,
                }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    fontWeight: "700",
                    color: darkSlate,
                  }}
                >
                  {q.degree}
                </div>
                <div
                  style={{ fontSize: "8px", color: coral, fontWeight: "500" }}
                >
                  {q.institution}
                </div>
                <div
                  style={{
                    fontSize: "7px",
                    color: "#90A4AE",
                    marginTop: "2px",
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
                fontSize: "9px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                color: coral,
                borderBottom: `2px solid ${lightPink}`,
                paddingBottom: "5px",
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
                  background: "#FAFAFA",
                  borderRadius: "6px",
                }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    fontWeight: "700",
                    color: darkSlate,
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
                          background: lightPink,
                          color: coralDark,
                          padding: "1px 6px",
                          borderRadius: "10px",
                          fontWeight: "600",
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
                      color: midSlate,
                      marginTop: "3px",
                      lineHeight: "1.5",
                    }}
                  >
                    {p.description}
                  </p>
                )}
                {p.link && (
                  <a href={p.link} style={{ fontSize: "7px", color: coral }}>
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
                letterSpacing: "1.5px",
                color: "#E91E63",
                borderBottom: "2px solid #E91E63",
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
                    background: "#FCE4EC",
                    borderRadius: "4px",
                    borderLeft: "3px solid #E91E63",
                  }}
                >
                  <div
                    style={{
                      color: "#C2185B",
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
                        color: "#E91E63",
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
                        color: "#546E7A",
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
  );
}
