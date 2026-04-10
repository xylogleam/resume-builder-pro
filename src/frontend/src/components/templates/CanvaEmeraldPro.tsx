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

const SideBar = ({
  label,
  children,
}: { label: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: "16px" }}>
    <div
      style={{
        color: "#FFB300",
        fontSize: "7px",
        fontWeight: 700,
        letterSpacing: "2px",
        textTransform: "uppercase",
        marginBottom: "8px",
        display: "flex",
        alignItems: "center",
        gap: "6px",
      }}
    >
      <span
        style={{ flex: 1, height: "1px", background: "#FFB300", opacity: 0.5 }}
      />
      {label}
      <span
        style={{ flex: 1, height: "1px", background: "#FFB300", opacity: 0.5 }}
      />
    </div>
    {children}
  </div>
);

const AmberBar = ({ level }: { level: string }) => (
  <div
    style={{
      height: "4px",
      background: "rgba(255,179,0,0.2)",
      borderRadius: "2px",
      marginTop: "3px",
      overflow: "hidden",
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${levelPct(level)}%`,
        background: "linear-gradient(90deg, #FFB300, #FFF176)",
        borderRadius: "2px",
      }}
    />
  </div>
);

export default function CanvaEmeraldPro({ data, isPrint = false }: Props) {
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
  void fs;

  return (
    <div
      className={`${fs} w-full h-full flex`}
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        background: "#E0F2F1",
        minHeight: "100%",
      }}
    >
      {/* LEFT SIDEBAR */}
      <aside
        style={{
          width: "36%",
          background:
            "linear-gradient(175deg, #00695C 0%, #00897B 50%, #26A69A 100%)",
          minHeight: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "0",
        }}
      >
        {/* Photo + Name */}
        <div
          style={{
            padding: "28px 16px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.15)",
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
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid #FFB300",
                boxShadow:
                  "0 0 0 3px rgba(255,179,0,0.3), 0 6px 20px rgba(0,0,0,0.3)",
              }}
            />
          ) : (
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.2)",
                border: "4px solid #FFB300",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "32px",
                color: "#fff",
                fontWeight: 700,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            style={{
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 800,
              textAlign: "center",
              marginTop: "12px",
              lineHeight: 1.2,
              textShadow: "0 1px 4px rgba(0,0,0,0.2)",
            }}
          >
            {p.name || "Your Name"}
          </h1>
          {jobTitle && (
            <div
              style={{
                color: "#FFB300",
                fontSize: "8px",
                fontWeight: 600,
                textAlign: "center",
                marginTop: "4px",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              {jobTitle}
            </div>
          )}
        </div>

        {/* Contact */}
        <div
          style={{
            padding: "16px",
            borderBottom: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          <SideBar label="Contact">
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
                    alignItems: "flex-start",
                    gap: "6px",
                    marginBottom: "6px",
                  }}
                >
                  <span
                    style={{
                      color: "#FFB300",
                      fontSize: "9px",
                      marginTop: "1px",
                    }}
                  >
                    {x.icon}
                  </span>
                  <span
                    style={{
                      color: "#E0F2F1",
                      fontSize: "8px",
                      lineHeight: 1.4,
                      wordBreak: "break-all",
                    }}
                  >
                    {x.val}
                  </span>
                </div>
              ))}
          </SideBar>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div
            style={{
              padding: "16px",
              borderBottom: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <SideBar label="Skills">
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "8px" }}>
                  <div
                    style={{
                      color: "#E0F2F1",
                      fontSize: "8px",
                      fontWeight: 500,
                    }}
                  >
                    {s.name}
                  </div>
                  <AmberBar level={s.level} />
                </div>
              ))}
            </SideBar>
          </div>
        )}

        {/* Languages */}
        {langs.length > 0 && (
          <div style={{ padding: "16px" }}>
            <SideBar label="Languages">
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "8px" }}>
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span
                      style={{
                        color: "#E0F2F1",
                        fontSize: "8px",
                        fontWeight: 500,
                      }}
                    >
                      {l.name}
                    </span>
                    <span style={{ color: "#FFD54F", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <AmberBar level={l.level} />
                </div>
              ))}
            </SideBar>
          </div>
        )}
      </aside>

      {/* RIGHT MAIN */}
      <main
        style={{ width: "64%", background: "#FFFFFF", padding: "28px 22px" }}
      >
        {/* Header strip */}
        <div
          style={{
            marginBottom: "20px",
            paddingBottom: "12px",
            borderBottom: "3px solid #00695C",
          }}
        >
          <h2
            style={{
              color: "#00695C",
              fontSize: "22px",
              fontWeight: 800,
              letterSpacing: "-0.3px",
            }}
          >
            {p.name || "Your Name"}
          </h2>
          {jobTitle && (
            <div
              style={{
                color: "#26A69A",
                fontSize: "10px",
                fontWeight: 600,
                marginTop: "2px",
              }}
            >
              {jobTitle}
            </div>
          )}
        </div>

        {/* Profile Summary */}
        {profileSummary && (
          <section style={{ marginBottom: "16px" }}>
            <div
              style={{
                fontSize: "7px",
                fontWeight: 700,
                color: "#00695C",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "6px",
                borderLeft: "3px solid #FFB300",
                paddingLeft: "8px",
              }}
            >
              Profile Summary
            </div>
            <p style={{ color: "#374151", fontSize: "8px", lineHeight: 1.6 }}>
              {profileSummary}
            </p>
          </section>
        )}

        {sectionOrder
          .filter(
            (s) => !["personalDetails", "skills", "languages"].includes(s),
          )
          .map((section) => {
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      fontSize: "7px",
                      fontWeight: 700,
                      color: "#00695C",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                      borderLeft: "3px solid #FFB300",
                      paddingLeft: "8px",
                    }}
                  >
                    Work Experience
                  </div>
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
                          paddingTop: "2px",
                        }}
                      >
                        <div
                          style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "#00695C",
                            flexShrink: 0,
                          }}
                        />
                        {i < workExperience.length - 1 && (
                          <div
                            style={{
                              width: "1px",
                              flex: 1,
                              background: "#B2DFDB",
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
                            color: "#00897B",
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
                <section key="qualifications" style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      fontSize: "7px",
                      fontWeight: 700,
                      color: "#00695C",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                      borderLeft: "3px solid #FFB300",
                      paddingLeft: "8px",
                    }}
                  >
                    Education
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        style={{
                          padding: "8px 10px",
                          borderRadius: "6px",
                          background: "#E0F2F1",
                          borderLeft: "3px solid #00695C",
                        }}
                      >
                        <div
                          style={{
                            color: "#00695C",
                            fontSize: "10px",
                            fontWeight: 700,
                          }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#26A69A", fontSize: "8px" }}>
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
                  </div>
                </section>
              );

            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" style={{ marginBottom: "18px" }}>
                  <div
                    style={{
                      fontSize: "7px",
                      fontWeight: 700,
                      color: "#00695C",
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                      borderLeft: "3px solid #FFB300",
                      paddingLeft: "8px",
                    }}
                  >
                    Projects
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        style={{
                          padding: "8px 10px",
                          borderRadius: "6px",
                          background: "#F9FAFB",
                          border: "1px solid #B2DFDB",
                        }}
                      >
                        <div
                          style={{
                            color: "#00695C",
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
                                  background: "#00695C",
                                  color: "#fff",
                                  fontSize: "6px",
                                  padding: "1px 5px",
                                  borderRadius: "3px",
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
                            style={{ color: "#26A69A", fontSize: "7px" }}
                          >
                            {pr.link}
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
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
                color: "#00695C",
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: "10px",
                borderLeft: "3px solid #FFB300",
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
                    background: "#E0F2F1",
                    borderRadius: "4px",
                    borderLeft: "3px solid #00695C",
                  }}
                >
                  <div
                    style={{
                      color: "#00695C",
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
                        color: "#26A69A",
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
