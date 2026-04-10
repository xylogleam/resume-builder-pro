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

const levelStars = (l: string) => Math.round((levelPct(l) / 100) * 5);

const GoldStars = ({ level }: { level: string }) => {
  const filled = levelStars(level);
  return (
    <div style={{ display: "flex", gap: "2px", marginTop: "2px" }}>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          style={{
            color: s <= filled ? "#B8860B" : "rgba(184,134,11,0.2)",
            fontSize: "8px",
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default function CanvaGoldenExecutive({ data, isPrint = false }: Props) {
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
        background: "#FFFFF0",
        minHeight: "100%",
      }}
    >
      {/* CENTERED HEADER */}
      <header
        style={{
          background: "#FFFFF0",
          padding: "24px 30px 16px",
          textAlign: "center",
          borderBottom: "3px solid #B8860B",
          position: "relative",
        }}
      >
        {/* Decorative corner ornaments */}
        <div
          style={{
            position: "absolute",
            top: "8px",
            left: "12px",
            fontSize: "14px",
            color: "rgba(184,134,11,0.3)",
          }}
        >
          ❧
        </div>
        <div
          style={{
            position: "absolute",
            top: "8px",
            right: "12px",
            fontSize: "14px",
            color: "rgba(184,134,11,0.3)",
            transform: "scaleX(-1)",
          }}
        >
          ❧
        </div>

        {/* Photo — centered above name */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "10px",
          }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "74px",
                height: "74px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid #B8860B",
                boxShadow: "0 0 0 2px #FFFFF0, 0 0 0 5px #B8860B",
              }}
            />
          ) : (
            <div
              style={{
                width: "74px",
                height: "74px",
                borderRadius: "50%",
                background: "#1C1C1C",
                border: "3px solid #B8860B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                color: "#B8860B",
                fontWeight: 700,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
        </div>

        <h1
          style={{
            color: "#1C1C1C",
            fontSize: "22px",
            fontWeight: 800,
            letterSpacing: "1px",
            fontFamily: "'Georgia', serif",
          }}
        >
          {p.name || "Your Name"}
        </h1>

        {/* Golden divider line */}
        <div
          style={{
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, #B8860B, transparent)",
            margin: "6px auto",
            width: "60%",
          }}
        />

        {jobTitle && (
          <div
            style={{
              color: "#8B7355",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "10px",
            }}
          >
            {jobTitle}
          </div>
        )}

        {/* Contact info row */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "14px",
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
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <span style={{ color: "#B8860B", fontSize: "8px" }}>
                  {x.icon}
                </span>
                <span style={{ color: "#4a4a4a", fontSize: "7px" }}>
                  {x.val}
                </span>
              </div>
            ))}
        </div>
      </header>

      {/* BODY: TWO COLUMNS */}
      <div style={{ display: "flex", flex: 1 }}>
        {/* LEFT COLUMN — dark bg with golden text */}
        <aside
          style={{
            width: "35%",
            background: "#1C1C1C",
            padding: "20px 14px",
            display: "flex",
            flexDirection: "column",
            gap: "0",
          }}
        >
          {/* Contact Details */}
          <div style={{ marginBottom: "18px" }}>
            <div
              style={{
                color: "#B8860B",
                fontSize: "7px",
                fontWeight: 700,
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                marginBottom: "10px",
                paddingBottom: "4px",
                borderBottom: "1px solid rgba(184,134,11,0.4)",
              }}
            >
              Details
            </div>
            {[
              { label: "CNIC", val: p.cnic },
              { label: "Father", val: p.fatherName },
              { label: "Religion", val: p.religion },
              { label: "Nationality", val: p.nationality },
              { label: "DOB", val: p.dob },
            ]
              .filter((x) => x.val)
              .map((x, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "6px" }}>
                  <div
                    style={{
                      color: "#8B7355",
                      fontSize: "6.5px",
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    {x.label}
                  </div>
                  <div
                    style={{
                      color: "#E5E5E0",
                      fontSize: "8px",
                      lineHeight: 1.3,
                      wordBreak: "break-all",
                    }}
                  >
                    {x.val}
                  </div>
                </div>
              ))}
          </div>

          {/* Skills */}
          {skills.length > 0 && (
            <div style={{ marginBottom: "18px" }}>
              <div
                style={{
                  color: "#B8860B",
                  fontSize: "7px",
                  fontWeight: 700,
                  letterSpacing: "2.5px",
                  textTransform: "uppercase",
                  marginBottom: "10px",
                  paddingBottom: "4px",
                  borderBottom: "1px solid rgba(184,134,11,0.4)",
                }}
              >
                Expertise
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "8px" }}>
                  <div style={{ color: "#E5E5E0", fontSize: "8px" }}>
                    {s.name}
                  </div>
                  <GoldStars level={s.level} />
                </div>
              ))}
            </div>
          )}

          {/* Languages */}
          {langs.length > 0 && (
            <div>
              <div
                style={{
                  color: "#B8860B",
                  fontSize: "7px",
                  fontWeight: 700,
                  letterSpacing: "2.5px",
                  textTransform: "uppercase",
                  marginBottom: "10px",
                  paddingBottom: "4px",
                  borderBottom: "1px solid rgba(184,134,11,0.4)",
                }}
              >
                Languages
              </div>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} style={{ marginBottom: "8px" }}>
                  <div
                    style={{ display: "flex", justifyContent: "space-between" }}
                  >
                    <span style={{ color: "#E5E5E0", fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: "#8B7355", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <GoldStars level={l.level} />
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT COLUMN — ivory bg */}
        <main
          style={{ width: "65%", background: "#FFFFF0", padding: "20px 18px" }}
        >
          {/* Profile Summary */}
          {profileSummary && (
            <section style={{ marginBottom: "18px" }}>
              <div
                style={{
                  fontSize: "8px",
                  fontWeight: 700,
                  color: "#1C1C1C",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                  paddingBottom: "3px",
                  borderBottom: "1px solid #B8860B",
                }}
              >
                Profile
              </div>
              <p
                style={{
                  color: "#374151",
                  fontSize: "8px",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                }}
              >
                {profileSummary}
              </p>
            </section>
          )}

          {sectionOrder
            .filter(
              (s) => !["personalDetails", "skills", "languages"].includes(s),
            )
            .map((section) => {
              const secHead = (label: string) => (
                <div
                  style={{
                    fontSize: "8px",
                    fontWeight: 700,
                    color: "#1C1C1C",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    marginBottom: "10px",
                    paddingBottom: "3px",
                    borderBottom: "1px solid #B8860B",
                  }}
                >
                  {label}
                </div>
              );

              if (section === "workExperience" && workExperience.length > 0)
                return (
                  <section
                    key="workExperience"
                    style={{ marginBottom: "18px" }}
                  >
                    {secHead("Experience")}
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
                              background: "#B8860B",
                              flexShrink: 0,
                            }}
                          />
                          {i < workExperience.length - 1 && (
                            <div
                              style={{
                                width: "1px",
                                flex: 1,
                                background: "rgba(184,134,11,0.3)",
                                marginTop: "2px",
                              }}
                            />
                          )}
                        </div>
                        <div style={{ paddingBottom: "6px" }}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                            }}
                          >
                            <span
                              style={{
                                color: "#1C1C1C",
                                fontSize: "10px",
                                fontWeight: 700,
                                fontFamily: "'Georgia', serif",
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
                              color: "#8B7355",
                              fontSize: "9px",
                              fontWeight: 600,
                            }}
                          >
                            {w.company}
                          </div>
                          {w.description && (
                            <p
                              style={{
                                color: "#4b5563",
                                fontSize: "8px",
                                lineHeight: 1.6,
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
                    {secHead("Education")}
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        style={{
                          marginBottom: "8px",
                          padding: "8px 10px",
                          background: "rgba(184,134,11,0.05)",
                          border: "1px solid rgba(184,134,11,0.25)",
                          borderRadius: "4px",
                        }}
                      >
                        <div
                          style={{
                            color: "#1C1C1C",
                            fontSize: "10px",
                            fontWeight: 700,
                            fontFamily: "'Georgia', serif",
                          }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#8B7355", fontSize: "8px" }}>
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
                    {secHead("Projects")}
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        style={{
                          marginBottom: "8px",
                          padding: "8px 10px",
                          background: "rgba(184,134,11,0.05)",
                          border: "1px solid rgba(184,134,11,0.25)",
                          borderRadius: "4px",
                        }}
                      >
                        <div
                          style={{
                            color: "#1C1C1C",
                            fontSize: "9px",
                            fontWeight: 700,
                            fontFamily: "'Georgia', serif",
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
                                  background: "rgba(184,134,11,0.15)",
                                  color: "#8B7355",
                                  fontSize: "6px",
                                  padding: "1px 5px",
                                  borderRadius: "2px",
                                  border: "1px solid rgba(184,134,11,0.3)",
                                  fontWeight: 600,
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
                              lineHeight: 1.6,
                              marginTop: "3px",
                            }}
                          >
                            {pr.description}
                          </p>
                        )}
                        {pr.link && (
                          <a
                            href={pr.link}
                            style={{ color: "#8B7355", fontSize: "7px" }}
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
                  fontSize: "8px",
                  fontWeight: 700,
                  color: "#1C1C1C",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  marginBottom: "10px",
                  paddingBottom: "3px",
                  borderBottom: "1px solid #B8860B",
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
                      background: "rgba(184,134,11,0.05)",
                      border: "1px solid rgba(184,134,11,0.25)",
                      borderRadius: "4px",
                    }}
                  >
                    <div
                      style={{
                        color: "#1C1C1C",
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
                          color: "#8B7355",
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
