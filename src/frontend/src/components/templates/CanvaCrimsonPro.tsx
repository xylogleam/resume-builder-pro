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

export default function CanvaCrimsonPro({ data, isPrint = false }: Props) {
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
  const profileSummary =
    aboutMe?.trim() ||
    (data as ResumeData & { profileSummary?: string }).profileSummary ||
    "";

  const crimson = "#8B0000";
  const crimsonMid = "#A80000";
  const crimsonLight = "#FFF0F0";
  const crimsonAccent = "#C0392B";

  return (
    <div
      style={{
        fontFamily: "'Palatino Linotype', 'Georgia', serif",
        background: "#F5F5F5",
        width: "100%",
        minHeight: "100%",
        fontSize: isPrint ? "10px" : "9.5px",
        display: "flex",
      }}
    >
      {/* LEFT SIDEBAR — Deep Crimson */}
      <aside
        style={{
          width: "33%",
          background: `linear-gradient(170deg, ${crimson} 0%, ${crimsonMid} 50%, ${crimsonAccent} 100%)`,
          minHeight: "100%",
          padding: "28px 16px",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: "-30px",
            right: "-30px",
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.05)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "-25px",
            width: "80px",
            height: "80px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "45%",
            right: "-15px",
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            pointerEvents: "none",
          }}
        />

        {/* Profile Photo */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "96px",
                height: "96px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid rgba(255,255,255,0.6)",
                boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
              }}
            />
          ) : (
            <div
              style={{
                width: "96px",
                height: "96px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.15)",
                border: "4px solid rgba(255,255,255,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "32px",
                fontWeight: 700,
                color: "#fff",
                boxShadow: "0 6px 24px rgba(0,0,0,0.35)",
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}

          <h1
            style={{
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 700,
              textAlign: "center",
              marginTop: "14px",
              lineHeight: 1.2,
              letterSpacing: "0.3px",
            }}
          >
            {p.name || "Your Name"}
          </h1>

          {/* Gold-ish divider line */}
          <div
            style={{
              width: "50px",
              height: "2px",
              background: "rgba(255,220,180,0.7)",
              margin: "8px auto",
            }}
          />

          {(data as ResumeData & { jobTitle?: string; title?: string })
            .jobTitle && (
            <div
              style={{
                color: "rgba(255,220,180,0.9)",
                fontSize: "8px",
                textAlign: "center",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                fontFamily: "'Segoe UI', Arial, sans-serif",
              }}
            >
              {
                (data as ResumeData & { jobTitle?: string; title?: string })
                  .jobTitle
              }
            </div>
          )}
        </div>

        {/* Contact Details */}
        <div style={{ marginBottom: "18px" }}>
          <h3
            style={{
              color: "rgba(255,220,180,0.85)",
              fontSize: "7.5px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "10px",
              fontFamily: "'Segoe UI', Arial, sans-serif",
            }}
          >
            Contact
          </h3>
          {[
            { icon: "✉", label: "Email", val: p.email },
            { icon: "☎", label: "Phone", val: p.phone },
            { icon: "🌍", label: "Nationality", val: p.nationality },
            { icon: "🪪", label: "CNIC", val: p.cnic },
            { icon: "🎂", label: "DOB", val: p.dob },
            { icon: "👤", label: "Father's Name", val: p.fatherName },
            { icon: "☪", label: "Religion", val: p.religion },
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
                  marginBottom: "7px",
                }}
              >
                <span
                  style={{
                    color: "rgba(255,200,160,0.8)",
                    fontSize: "9px",
                    flexShrink: 0,
                  }}
                >
                  {x.icon}
                </span>
                <span
                  style={{
                    color: "rgba(255,255,255,0.88)",
                    fontSize: "7.5px",
                    wordBreak: "break-all",
                    lineHeight: 1.4,
                    fontFamily: "'Segoe UI', Arial, sans-serif",
                  }}
                >
                  {x.val}
                </span>
              </div>
            ))}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div style={{ marginBottom: "18px" }}>
            <div
              style={{
                height: "1px",
                background: "rgba(255,220,180,0.3)",
                marginBottom: "12px",
              }}
            />
            <h3
              style={{
                color: "rgba(255,220,180,0.85)",
                fontSize: "7.5px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "2px",
                marginBottom: "10px",
                fontFamily: "'Segoe UI', Arial, sans-serif",
              }}
            >
              Skills
            </h3>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "8px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "3px",
                  }}
                >
                  <span
                    style={{
                      color: "rgba(255,255,255,0.9)",
                      fontSize: "8px",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {s.name}
                  </span>
                  <div style={{ display: "flex", gap: "3px" }}>
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        style={{
                          width: "7px",
                          height: "7px",
                          borderRadius: "50%",
                          background:
                            d <= dotLevel(s.level)
                              ? "rgba(255,220,180,0.9)"
                              : "rgba(255,255,255,0.2)",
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
          <div>
            <div
              style={{
                height: "1px",
                background: "rgba(255,220,180,0.3)",
                marginBottom: "12px",
              }}
            />
            <h3
              style={{
                color: "rgba(255,220,180,0.85)",
                fontSize: "7.5px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "2px",
                marginBottom: "10px",
                fontFamily: "'Segoe UI', Arial, sans-serif",
              }}
            >
              Languages
            </h3>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "9px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "3px",
                  }}
                >
                  <span
                    style={{
                      color: "rgba(255,255,255,0.9)",
                      fontSize: "8px",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {l.name}
                  </span>
                  <span
                    style={{
                      color: "rgba(255,200,160,0.8)",
                      fontSize: "7px",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {l.level}
                  </span>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    height: "4px",
                    borderRadius: "2px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(255,220,180,0.75)",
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

      {/* RIGHT MAIN — Clean White */}
      <main
        style={{ width: "67%", background: "#FFFFFF", padding: "28px 24px" }}
      >
        {/* Profile Summary */}
        {profileSummary && (
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "8px",
              }}
            >
              <h3
                style={{
                  color: crimson,
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  margin: 0,
                }}
              >
                Profile Summary
              </h3>
              <div
                style={{
                  flex: 1,
                  height: "1px",
                  background: crimsonLight,
                  borderTop: `1px solid ${crimson}40`,
                }}
              />
            </div>
            <p
              style={{
                color: "#444",
                fontSize: "8.5px",
                lineHeight: 1.8,
                fontFamily: "'Segoe UI', Arial, sans-serif",
              }}
            >
              {profileSummary}
            </p>
          </div>
        )}

        {/* Work Experience */}
        {workExperience.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <h3
                style={{
                  color: crimson,
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  margin: 0,
                }}
              >
                Work Experience
              </h3>
              <div
                style={{ flex: 1, height: "1px", background: `${crimson}40` }}
              />
            </div>
            {workExperience.map((w, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  marginBottom: "14px",
                  paddingLeft: "14px",
                  borderLeft: `2px solid ${crimsonLight}`,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "-5px",
                    top: "4px",
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: crimson,
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      color: "#1A1A1A",
                      fontSize: "10.5px",
                      fontWeight: 700,
                    }}
                  >
                    {w.title}
                  </span>
                  <span
                    style={{
                      color: crimson,
                      fontSize: "7.5px",
                      whiteSpace: "nowrap",
                      background: crimsonLight,
                      padding: "2px 7px",
                      borderRadius: "10px",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {w.startDate}
                    {w.endDate ? ` – ${w.endDate}` : ""}
                  </span>
                </div>
                <div
                  style={{
                    color: crimsonAccent,
                    fontSize: "8.5px",
                    fontWeight: 600,
                    marginTop: "2px",
                    fontFamily: "'Segoe UI', Arial, sans-serif",
                  }}
                >
                  {w.company}
                </div>
                {w.description && (
                  <p
                    style={{
                      color: "#555",
                      fontSize: "8px",
                      lineHeight: 1.65,
                      marginTop: "4px",
                      fontFamily: "'Segoe UI', Arial, sans-serif",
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
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <h3
                style={{
                  color: crimson,
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  margin: 0,
                }}
              >
                Education
              </h3>
              <div
                style={{ flex: 1, height: "1px", background: `${crimson}40` }}
              />
            </div>
            {qualifications.map((q, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  marginBottom: "12px",
                  paddingLeft: "14px",
                  borderLeft: `2px solid ${crimsonLight}`,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "-5px",
                    top: "4px",
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: crimson,
                  }}
                />
                <div
                  style={{
                    color: "#1A1A1A",
                    fontSize: "10px",
                    fontWeight: 700,
                  }}
                >
                  {q.degree}
                </div>
                <div
                  style={{
                    color: crimsonAccent,
                    fontSize: "8.5px",
                    marginTop: "2px",
                    fontFamily: "sans-serif",
                  }}
                >
                  {q.institution}
                </div>
                <div style={{ display: "flex", gap: "10px", marginTop: "2px" }}>
                  <span
                    style={{
                      color: "#888",
                      fontSize: "7.5px",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {q.year}
                  </span>
                  {q.grade && (
                    <span
                      style={{
                        color: crimson,
                        fontSize: "7.5px",
                        fontWeight: 600,
                        fontFamily: "sans-serif",
                        background: crimsonLight,
                        padding: "1px 5px",
                        borderRadius: "6px",
                      }}
                    >
                      {q.grade}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <h3
                style={{
                  color: crimson,
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  margin: 0,
                }}
              >
                Projects
              </h3>
              <div
                style={{ flex: 1, height: "1px", background: `${crimson}40` }}
              />
            </div>
            {projects.map((proj, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  background: "#FAFAFA",
                  border: "1px solid #EAEAEA",
                  borderLeft: `3px solid ${crimson}`,
                  borderRadius: "0 6px 6px 0",
                  padding: "9px 12px",
                  marginBottom: "8px",
                }}
              >
                <div
                  style={{
                    color: "#1A1A1A",
                    fontSize: "9.5px",
                    fontWeight: 700,
                  }}
                >
                  {proj.name}
                </div>
                {proj.technologies && (
                  <div
                    style={{
                      color: crimsonAccent,
                      fontSize: "7.5px",
                      fontStyle: "italic",
                      marginTop: "2px",
                      fontFamily: "sans-serif",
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
                      lineHeight: 1.55,
                      marginTop: "4px",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {proj.description}
                  </p>
                )}
                {proj.link && (
                  <div
                    style={{
                      color: crimsonAccent,
                      fontSize: "7px",
                      marginTop: "4px",
                      fontFamily: "sans-serif",
                    }}
                  >
                    {proj.link}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {refs.length > 0 && (
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <h3
                style={{
                  color: "#8B0000",
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  margin: 0,
                }}
              >
                References
              </h3>
              <div
                style={{ flex: 1, height: "1px", background: "#8B000040" }}
              />
            </div>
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
                    background: "#FAFAFA",
                    border: "1px solid #EAEAEA",
                    borderLeft: "3px solid #8B0000",
                    borderRadius: "0 6px 6px 0",
                    padding: "9px 12px",
                  }}
                >
                  <div
                    style={{
                      color: "#1A1A1A",
                      fontSize: "9.5px",
                      fontWeight: 700,
                      wordBreak: "break-word",
                    }}
                  >
                    {ref.name}
                  </div>
                  {ref.position && (
                    <div
                      style={{
                        color: "#C0392B",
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
                        color: "#555",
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
                        color: "#888",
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
                        color: "#888",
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
