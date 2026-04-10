import type { Language, Reference, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

const levelPct = (l: string) =>
  ({
    beginner: 20,
    elementary: 35,
    intermediate: 55,
    "upper-intermediate": 70,
    advanced: 85,
    proficient: 95,
    native: 100,
  })[l?.toLowerCase()] ?? 50;

const OrangeBar = ({ level }: { level: string }) => (
  <div
    style={{
      height: "3px",
      background: "rgba(230,81,0,0.2)",
      borderRadius: "2px",
      marginTop: "3px",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${levelPct(level)}%`,
        background: "linear-gradient(90deg, #E65100, #FF6D00)",
        borderRadius: "2px",
      }}
    />
  </div>
);

export default function CanvaOrangeSpark({ data, isPrint = false }: Props) {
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
    sectionOrder,
  } = data;
  const langs: Language[] = languages ?? [];
  const refs: Reference[] = references ?? [];
  const profileSummary =
    aboutMe?.trim() ||
    (data as ResumeData & { profileSummary?: string }).profileSummary ||
    "";
  const jobTitle =
    (p as typeof p & { title?: string; jobTitle?: string }).title ||
    (p as typeof p & { title?: string; jobTitle?: string }).jobTitle ||
    "";

  const fs = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";

  return (
    <div
      className={`${fs} w-full h-full flex`}
      style={{
        fontFamily: "'Arial', 'Helvetica', sans-serif",
        background: "#FFF8F0",
        minHeight: "100%",
      }}
    >
      {/* LEFT SIDEBAR */}
      <aside
        style={{
          width: "34%",
          background: "#212121",
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Photo + Name */}
        <div
          style={{
            padding: "24px 14px 18px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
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
                width: "86px",
                height: "86px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #E65100",
                boxShadow: "0 0 0 3px rgba(230,81,0,0.25)",
              }}
            />
          ) : (
            <div
              style={{
                width: "86px",
                height: "86px",
                borderRadius: "50%",
                background: "rgba(230,81,0,0.2)",
                border: "3px solid #E65100",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                color: "#E65100",
                fontWeight: 800,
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
            }}
          >
            {p.name || "Your Name"}
          </h1>
          {jobTitle && (
            <div
              style={{
                color: "#E65100",
                fontSize: "7px",
                fontWeight: 600,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                marginTop: "4px",
                textAlign: "center",
              }}
            >
              {jobTitle}
            </div>
          )}
        </div>

        {/* Contact */}
        <div
          style={{
            padding: "14px",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <div
            style={{
              color: "#E65100",
              fontSize: "7px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Contact
          </div>
          {[
            { icon: "✉", val: p.email },
            { icon: "📱", val: p.phone },
            { icon: "🪪", val: p.cnic },
            { icon: "📅", val: p.dob ? `DOB: ${p.dob}` : "" },
            { icon: "👤", val: p.fatherName ? `F/N: ${p.fatherName}` : "" },
            { icon: "✦", val: p.religion },
            { icon: "🌍", val: p.nationality },
          ]
            .filter((x) => x.val)
            .map((x, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: "6px",
                  marginBottom: "5px",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: "#E65100", fontSize: "9px" }}>
                  {x.icon}
                </span>
                <span
                  style={{
                    color: "#E0E0E0",
                    fontSize: "7px",
                    lineHeight: 1.4,
                    wordBreak: "break-all",
                  }}
                >
                  {x.val}
                </span>
              </div>
            ))}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div
            style={{
              padding: "14px",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                color: "#E65100",
                fontSize: "7px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              Skills
            </div>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "7px" }}>
                <div style={{ color: "#F5F5F5", fontSize: "8px" }}>
                  {s.name}
                </div>
                <OrangeBar level={s.level} />
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {langs.length > 0 && (
          <div style={{ padding: "14px" }}>
            <div
              style={{
                color: "#E65100",
                fontSize: "7px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              Languages
            </div>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "7px" }}>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <span style={{ color: "#F5F5F5", fontSize: "8px" }}>
                    {l.name}
                  </span>
                  <span style={{ color: "#BDBDBD", fontSize: "7px" }}>
                    {l.level}
                  </span>
                </div>
                <OrangeBar level={l.level} />
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* RIGHT MAIN */}
      <main
        style={{ width: "66%", background: "#FFF8F0", padding: "24px 20px" }}
      >
        {/* Header */}
        <div style={{ marginBottom: "18px" }}>
          <h2
            style={{
              color: "#212121",
              fontSize: "22px",
              fontWeight: 800,
              letterSpacing: "-0.5px",
              lineHeight: 1.1,
            }}
          >
            {p.name || "Your Name"}
          </h2>
          {jobTitle && (
            <div
              style={{
                color: "#E65100",
                fontSize: "9px",
                fontWeight: 700,
                letterSpacing: "1px",
                textTransform: "uppercase",
                marginTop: "3px",
                paddingBottom: "10px",
                borderBottom: "2px solid #E65100",
              }}
            >
              {jobTitle}
            </div>
          )}
          {!jobTitle && (
            <div
              style={{
                height: "2px",
                background: "#E65100",
                width: "100%",
                marginTop: "6px",
              }}
            />
          )}
        </div>

        {/* Profile Summary */}
        {profileSummary && (
          <section style={{ marginBottom: "16px" }}>
            <div
              style={{
                fontSize: "7px",
                fontWeight: 700,
                color: "#212121",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "6px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Profile
              <span style={{ flex: 1, height: "1px", background: "#E65100" }} />
            </div>
            <p style={{ color: "#4a4a4a", fontSize: "8px", lineHeight: 1.6 }}>
              {profileSummary}
            </p>
          </section>
        )}

        {sectionOrder
          .filter(
            (s) => !["personalDetails", "skills", "languages"].includes(s),
          )
          .map((section) => {
            const sectionHeader = (label: string) => (
              <div
                style={{
                  fontSize: "7px",
                  fontWeight: 700,
                  color: "#212121",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "10px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {label}
                <span
                  style={{ flex: 1, height: "2px", background: "#E65100" }}
                />
              </div>
            );

            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" style={{ marginBottom: "18px" }}>
                  {sectionHeader("Experience")}
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      style={{
                        marginBottom: "10px",
                        paddingLeft: "10px",
                        borderLeft: "3px solid #E65100",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                        }}
                      >
                        <span
                          style={{
                            color: "#212121",
                            fontSize: "10px",
                            fontWeight: 700,
                          }}
                        >
                          {w.title}
                        </span>
                        <span
                          style={{
                            color: "#9ca3af",
                            fontSize: "7px",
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
                          color: "#E65100",
                          fontSize: "8px",
                          fontWeight: 600,
                        }}
                      >
                        {w.company}
                      </div>
                      {w.description && (
                        <p
                          style={{
                            color: "#4a4a4a",
                            fontSize: "8px",
                            lineHeight: 1.5,
                            marginTop: "3px",
                          }}
                        >
                          {w.description}
                        </p>
                      )}
                    </div>
                  ))}
                </section>
              );

            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" style={{ marginBottom: "18px" }}>
                  {sectionHeader("Education")}
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      style={{
                        marginBottom: "8px",
                        padding: "8px 10px",
                        borderRadius: "4px",
                        background: "#FFF3E0",
                        borderLeft: "3px solid #E65100",
                      }}
                    >
                      <div
                        style={{
                          color: "#212121",
                          fontSize: "10px",
                          fontWeight: 700,
                        }}
                      >
                        {q.degree}
                      </div>
                      <div style={{ color: "#E65100", fontSize: "8px" }}>
                        {q.institution}
                      </div>
                      <div
                        style={{
                          color: "#9ca3af",
                          fontSize: "7px",
                          marginTop: "2px",
                        }}
                      >
                        {q.year}
                        {q.grade ? ` · Grade: ${q.grade}` : ""}
                      </div>
                    </div>
                  ))}
                </section>
              );

            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" style={{ marginBottom: "18px" }}>
                  {sectionHeader("Projects")}
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      style={{
                        marginBottom: "8px",
                        padding: "8px 10px",
                        borderRadius: "4px",
                        background: "#FFFFFF",
                        border: "1px solid #FFE0CC",
                      }}
                    >
                      <div
                        style={{
                          color: "#212121",
                          fontSize: "9px",
                          fontWeight: 700,
                        }}
                      >
                        {pr.name}
                      </div>
                      {pr.technologies && (
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "3px",
                            marginTop: "3px",
                          }}
                        >
                          {pr.technologies.split(",").map((t, ti) => (
                            // biome-ignore lint/suspicious/noArrayIndexKey: stable
                            <span
                              key={ti}
                              style={{
                                background: "#E65100",
                                color: "#fff",
                                fontSize: "6px",
                                padding: "1px 5px",
                                borderRadius: "2px",
                              }}
                            >
                              {t.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                      {pr.description && (
                        <p
                          style={{
                            color: "#4a4a4a",
                            fontSize: "8px",
                            lineHeight: 1.5,
                            marginTop: "3px",
                          }}
                        >
                          {pr.description}
                        </p>
                      )}
                      {pr.link && (
                        <a
                          href={pr.link}
                          style={{ color: "#E65100", fontSize: "7px" }}
                        >
                          {pr.link}
                        </a>
                      )}
                    </div>
                  ))}
                </section>
              );

            return null;
          })}
        {refs.length > 0 && (
          <section style={{ marginBottom: "18px" }}>
            <div
              style={{
                fontSize: "7px",
                fontWeight: 700,
                color: "#E65100",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "10px",
                borderLeft: "3px solid #E65100",
                paddingLeft: "8px",
              }}
            >
              References
            </div>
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
                    background: "#FFF8F0",
                    borderRadius: "4px",
                    borderLeft: "3px solid #E65100",
                  }}
                >
                  <div
                    style={{
                      color: "#E65100",
                      fontSize: "9px",
                      fontWeight: 700,
                      wordBreak: "break-word",
                    }}
                  >
                    {r.name}
                  </div>
                  {r.position && (
                    <div
                      style={{
                        color: "#FF6D00",
                        fontSize: "8px",
                        wordBreak: "break-word",
                      }}
                    >
                      {r.position}
                    </div>
                  )}
                  {r.company && (
                    <div
                      style={{
                        color: "#4b5563",
                        fontSize: "7.5px",
                        wordBreak: "break-word",
                      }}
                    >
                      {r.company}
                    </div>
                  )}
                  {r.phone && (
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: "7px",
                        wordBreak: "break-word",
                      }}
                    >
                      {r.phone}
                    </div>
                  )}
                  {r.email && (
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: "7px",
                        wordBreak: "break-word",
                      }}
                    >
                      {r.email}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
