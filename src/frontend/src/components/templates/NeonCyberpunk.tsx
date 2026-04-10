import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

const lvl = (l: string) =>
  ({
    beginner: 1,
    elementary: 1,
    intermediate: 2,
    "upper-intermediate": 3,
    advanced: 4,
    expert: 5,
    native: 5,
  })[l?.toLowerCase()] ?? 2;

export default function NeonCyberpunk({ data, isPrint = false }: Props) {
  const {
    personalDetails: p,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    sectionOrder,
    profilePictureUrl,
  } = data;
  const langs: Language[] = languages ?? [];
  const fs = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";
  const neon = "#39ff14";
  const cyan = "#00e5ff";
  const purple = "#bf00ff";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Courier New', 'Consolas', monospace",
        background: "#0a0a0a",
        color: "#e5e7eb",
      }}
    >
      {/* CYBERPUNK HEADER */}
      <header
        style={{
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a2a 100%)",
          borderBottom: "2px solid #39ff14",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #39ff14 0px, transparent 1px, transparent 20px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative flex items-center gap-4 px-5 py-5">
          {profilePictureUrl ? (
            <div className="relative flex-shrink-0">
              <img
                src={profilePictureUrl}
                alt="Profile"
                className="w-20 h-20 object-cover"
                style={{
                  border: "2px solid #39ff14",
                  filter: isPrint ? "none" : "drop-shadow(0 0 8px #39ff14)",
                }}
              />
            </div>
          ) : (
            <div
              className="w-20 h-20 flex items-center justify-center flex-shrink-0"
              style={{
                background: "#1a0a2a",
                border: "2px solid #39ff14",
                color: neon,
                fontSize: "26px",
                fontWeight: 900,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1
              style={{
                color: neon,
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              {p.name || "YOUR NAME"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1"
              style={{ color: cyan, fontSize: "8px" }}
            >
              {p.email && <span>📧 {p.email}</span>}
              {p.phone && <span>📞 {p.phone}</span>}
              {p.nationality && (
                <span style={{ color: "#e879f9" }}>⚡ {p.nationality}</span>
              )}
              {p.dob && <span>◉ {p.dob}</span>}
              {p.cnic && <span>🪪 {p.cnic}</span>}
              {p.fatherName && <span>👤 {p.fatherName}</span>}
              {p.religion && <span>✦ {p.religion}</span>}
            </div>
          </div>
        </div>
      </header>

      <div className="p-5">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((section) => {
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: neon, fontSize: "10px" }}>▶</span>
                    <h2
                      style={{
                        color: neon,
                        fontSize: "8px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "3px",
                      }}
                    >
                      Education
                    </h2>
                    <div
                      className="flex-1 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, #39ff14, transparent)",
                      }}
                    />
                  </div>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2.5"
                      style={{
                        background: "#111827",
                        border: "1px solid #374151",
                        borderLeft: "3px solid #39ff14",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#e5e7eb", fontSize: "10px" }}
                      >
                        {q.degree}
                      </div>
                      <div style={{ color: cyan, fontSize: "9px" }}>
                        {q.institution}
                      </div>
                      <div
                        className="flex gap-3 mt-0.5"
                        style={{ color: "#6b7280", fontSize: "8px" }}
                      >
                        <span>{q.year}</span>
                        {q.grade && (
                          <span style={{ color: neon }}>{q.grade}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </section>
              );
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: neon, fontSize: "10px" }}>▶</span>
                    <h2
                      style={{
                        color: neon,
                        fontSize: "8px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "3px",
                      }}
                    >
                      Experience
                    </h2>
                    <div
                      className="flex-1 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, #39ff14, transparent)",
                      }}
                    />
                  </div>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2.5"
                      style={{
                        background: "#111827",
                        border: "1px solid #374151",
                        borderLeft: "3px solid #00e5ff",
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#e5e7eb", fontSize: "10px" }}
                        >
                          {w.title}
                        </span>
                        <span style={{ color: "#6b7280", fontSize: "7px" }}>
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : ""}
                        </span>
                      </div>
                      <div style={{ color: cyan, fontSize: "9px" }}>
                        {w.company}
                      </div>
                      {w.description && (
                        <p
                          style={{
                            color: "#9ca3af",
                            fontSize: "8px",
                            lineHeight: 1.5,
                          }}
                          className="mt-0.5"
                        >
                          {w.description}
                        </p>
                      )}
                    </div>
                  ))}
                </section>
              );
            if (section === "skills" && skills.length > 0)
              return (
                <section key="skills" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: neon, fontSize: "10px" }}>▶</span>
                    <h2
                      style={{
                        color: neon,
                        fontSize: "8px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "3px",
                      }}
                    >
                      Skills
                    </h2>
                    <div
                      className="flex-1 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, #39ff14, transparent)",
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s, i) => {
                      const colors = [neon, cyan, purple, "#ff0080", "#ff6b00"];
                      return (
                        // biome-ignore lint/suspicious/noArrayIndexKey: stable
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded font-mono"
                          style={{
                            border: `1px solid ${colors[i % colors.length]}`,
                            color: colors[i % colors.length],
                            fontSize: "8px",
                            background: "#111827",
                          }}
                        >
                          {s.name}
                        </span>
                      );
                    })}
                  </div>
                </section>
              );
            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: neon, fontSize: "10px" }}>▶</span>
                    <h2
                      style={{
                        color: neon,
                        fontSize: "8px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "3px",
                      }}
                    >
                      Projects
                    </h2>
                    <div
                      className="flex-1 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, #39ff14, transparent)",
                      }}
                    />
                  </div>
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2.5 p-2.5"
                      style={{
                        background: "#111827",
                        border: "1px solid #374151",
                        borderLeft: "3px solid #bf00ff",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#e5e7eb", fontSize: "9px" }}
                      >
                        {pr.name}
                      </div>
                      {pr.technologies && (
                        <div style={{ color: purple, fontSize: "8px" }}>
                          {pr.technologies}
                        </div>
                      )}
                      {pr.description && (
                        <p
                          style={{
                            color: "#9ca3af",
                            fontSize: "8px",
                            lineHeight: 1.5,
                          }}
                          className="mt-0.5"
                        >
                          {pr.description}
                        </p>
                      )}
                      {pr.link && (
                        <a
                          href={pr.link}
                          style={{ color: cyan, fontSize: "7px" }}
                        >
                          {pr.link}
                        </a>
                      )}
                    </div>
                  ))}
                </section>
              );
            if (section === "languages" && langs.length > 0)
              return (
                <section key="languages" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ color: neon, fontSize: "10px" }}>▶</span>
                    <h2
                      style={{
                        color: neon,
                        fontSize: "8px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "3px",
                      }}
                    >
                      Languages
                    </h2>
                    <div
                      className="flex-1 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, #39ff14, transparent)",
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {langs.map((l, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="px-2.5 py-1.5"
                        style={{
                          background: "#111827",
                          border: "1px solid #00e5ff",
                          fontSize: "8px",
                        }}
                      >
                        <div style={{ color: cyan }}>{l.name}</div>
                        <div className="flex gap-0.5 mt-0.5">
                          {[1, 2, 3, 4, 5].map((d) => (
                            <div
                              key={d}
                              className="w-2 h-1"
                              style={{
                                background:
                                  d <= lvl(l.level) ? cyan : "#374151",
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            return null;
          })}
      </div>
    </div>
  );
}
