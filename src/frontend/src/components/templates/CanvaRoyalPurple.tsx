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

const GoldBar = ({ level }: { level: string }) => (
  <div
    style={{
      height: "4px",
      background: "rgba(255,215,0,0.25)",
      borderRadius: "2px",
      marginTop: "3px",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${levelPct(level)}%`,
        background: "linear-gradient(90deg, #B8860B, #FFD700)",
        borderRadius: "2px",
      }}
    />
  </div>
);

const SecTitle = ({
  color,
  children,
}: { color: string; children: React.ReactNode }) => (
  <div
    style={{
      fontSize: "7px",
      fontWeight: 700,
      letterSpacing: "2.5px",
      textTransform: "uppercase",
      color,
      marginBottom: "10px",
      paddingBottom: "4px",
      borderBottom: `2px solid ${color}`,
      display: "inline-block",
    }}
  >
    {children}
  </div>
);

export default function CanvaRoyalPurple({ data, isPrint = false }: Props) {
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
      className={`${fs} w-full h-full flex flex-col`}
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#FAFAFA",
        minHeight: "100%",
      }}
    >
      {/* TOP FULL-WIDTH HEADER */}
      <header
        style={{
          background:
            "linear-gradient(135deg, #4A148C 0%, #6A1B9A 50%, #7B1FA2 100%)",
          padding: "0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Diagonal geometric cut decoration */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            right: 0,
            width: "40%",
            height: "100%",
            background: "rgba(255,215,0,0.08)",
            clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "2px",
            background: "linear-gradient(90deg, #FFD700, transparent)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "20px 24px",
            position: "relative",
            zIndex: 1,
            gap: "16px",
          }}
        >
          {/* Name & Title (left) */}
          <div style={{ flex: 1 }}>
            <h1
              style={{
                color: "#FFFFFF",
                fontSize: "20px",
                fontWeight: 800,
                letterSpacing: "-0.5px",
                lineHeight: 1.1,
                fontFamily: "'Georgia', serif",
              }}
            >
              {p.name || "Your Name"}
            </h1>
            {jobTitle && (
              <div
                style={{
                  color: "#FFD700",
                  fontSize: "9px",
                  fontWeight: 600,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginTop: "4px",
                }}
              >
                {jobTitle}
              </div>
            )}
            {/* Contact row */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                marginTop: "10px",
              }}
            >
              {[
                { icon: "✉", val: p.email },
                { icon: "📱", val: p.phone },
                { icon: "🌍", val: p.nationality },
                { icon: "📅", val: p.dob },
              ]
                .filter((x) => x.val)
                .map((x, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: stable
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      background: "rgba(255,215,0,0.15)",
                      padding: "2px 6px",
                      borderRadius: "3px",
                      border: "1px solid rgba(255,215,0,0.3)",
                    }}
                  >
                    <span style={{ color: "#FFD700", fontSize: "8px" }}>
                      {x.icon}
                    </span>
                    <span style={{ color: "#F3E5F5", fontSize: "7px" }}>
                      {x.val}
                    </span>
                  </div>
                ))}
            </div>
          </div>

          {/* Photo (right) */}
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
                  border: "3px solid #FFD700",
                  boxShadow: "0 0 0 3px rgba(255,215,0,0.25)",
                }}
              />
            ) : (
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.15)",
                  border: "3px solid #FFD700",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                  color: "#fff",
                  fontWeight: 700,
                }}
              >
                {(p.name || "?")[0]?.toUpperCase()}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* BODY: TWO COLUMNS */}
      <div style={{ display: "flex", flex: 1 }}>
        {/* LEFT COLUMN */}
        <aside
          style={{
            width: "40%",
            background: "#F3E5F5",
            padding: "20px 16px",
            borderRight: "1px solid #E1BEE7",
          }}
        >
          {/* About Me */}
          {profileSummary && (
            <div style={{ marginBottom: "18px" }}>
              <SecTitle color="#4A148C">About Me</SecTitle>
              <p style={{ color: "#4a5568", fontSize: "8px", lineHeight: 1.6 }}>
                {profileSummary}
              </p>
            </div>
          )}

          {/* Extra details */}
          <div style={{ marginBottom: "18px" }}>
            <SecTitle color="#4A148C">Personal Info</SecTitle>
            {[
              { label: "CNIC", val: p.cnic },
              { label: "Father", val: p.fatherName },
              { label: "Religion", val: p.religion },
              { label: "Nationality", val: p.nationality },
            ]
              .filter((x) => x.val)
              .map((x, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "5px" }}>
                  <span
                    style={{
                      color: "#7B1FA2",
                      fontSize: "7px",
                      fontWeight: 700,
                    }}
                  >
                    {x.label}:{" "}
                  </span>
                  <span style={{ color: "#374151", fontSize: "8px" }}>
                    {x.val}
                  </span>
                </div>
              ))}
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "18px" }}>
              <SecTitle color="#4A148C">Skills</SecTitle>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "7px" }}>
                  <div
                    style={{
                      color: "#374151",
                      fontSize: "8px",
                      fontWeight: 500,
                    }}
                  >
                    {s.name}
                  </div>
                  <GoldBar level={s.level} />
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {langs.length > 0 && (
            <div>
              <SecTitle color="#4A148C">Languages</SecTitle>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "7px" }}>
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span style={{ color: "#374151", fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: "#7B1FA2", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <GoldBar level={l.level} />
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT COLUMN */}
        <main
          style={{ width: "60%", background: "#FFFFFF", padding: "20px 18px" }}
        >
          {sectionOrder
            .filter(
              (s) => !["personalDetails", "skills", "languages"].includes(s),
            )
            .map((section) => {
              if (section === "workExperience" && workExperience.length > 0)
                return (
                  <section
                    key="workExperience"
                    style={{ marginBottom: "18px" }}
                  >
                    <SecTitle color="#6A1B9A">Work Experience</SecTitle>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        style={{
                          marginBottom: "12px",
                          display: "flex",
                          gap: "10px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            paddingTop: "3px",
                          }}
                        >
                          <div
                            style={{
                              width: "9px",
                              height: "9px",
                              borderRadius: "50%",
                              background: "#4A148C",
                              border: "2px solid #FFD700",
                              flexShrink: 0,
                            }}
                          />
                          {i < workExperience.length - 1 && (
                            <div
                              style={{
                                width: "1px",
                                flex: 1,
                                background: "#CE93D8",
                                marginTop: "2px",
                              }}
                            />
                          )}
                        </div>
                        <div style={{ paddingBottom: "8px" }}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                            }}
                          >
                            <span
                              style={{
                                color: "#1a1a1a",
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
                              color: "#7B1FA2",
                              fontSize: "9px",
                              fontWeight: 500,
                            }}
                          >
                            {w.company}
                          </div>
                          {w.description && (
                            <p
                              style={{
                                color: "#4b5563",
                                fontSize: "8px",
                                lineHeight: 1.5,
                                marginTop: "3px",
                              }}
                            >
                              {w.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </section>
                );

              if (section === "qualifications" && qualifications.length > 0)
                return (
                  <section
                    key="qualifications"
                    style={{ marginBottom: "18px" }}
                  >
                    <SecTitle color="#6A1B9A">Education</SecTitle>
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        style={{
                          marginBottom: "8px",
                          padding: "8px 10px",
                          borderRadius: "6px",
                          background: "#FAF5FF",
                          borderLeft: "3px solid #FFD700",
                        }}
                      >
                        <div
                          style={{
                            color: "#4A148C",
                            fontSize: "10px",
                            fontWeight: 700,
                          }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#7B1FA2", fontSize: "8px" }}>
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
                    <SecTitle color="#6A1B9A">Projects</SecTitle>
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        style={{
                          marginBottom: "8px",
                          padding: "8px 10px",
                          borderRadius: "6px",
                          background: "#F9FAFB",
                          border: "1px solid #E9D5FF",
                        }}
                      >
                        <div
                          style={{
                            color: "#4A148C",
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
                                  background: "#FFD700",
                                  color: "#4A148C",
                                  fontSize: "6px",
                                  padding: "1px 5px",
                                  borderRadius: "3px",
                                  fontWeight: 700,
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
                              color: "#4b5563",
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
                            style={{ color: "#7B1FA2", fontSize: "7px" }}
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
                  letterSpacing: "2.5px",
                  textTransform: "uppercase",
                  color: "#6A1B9A",
                  marginBottom: "10px",
                  paddingBottom: "4px",
                  borderBottom: "2px solid #6A1B9A",
                  display: "inline-block",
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
                      background: "#FAF5FF",
                      borderRadius: "4px",
                      borderLeft: "3px solid #FFD700",
                    }}
                  >
                    <div
                      style={{
                        color: "#4A148C",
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
                          color: "#7B1FA2",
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
    </div>
  );
}
