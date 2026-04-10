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

export default function EngineerBlueprint({ data, isPrint = false }: Props) {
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
  const steel = "#1d4ed8";
  const darkSteel = "#1e3a8a";
  const yellow = "#ca8a04";
  const bg = "#f8fafd";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Courier New', 'Consolas', monospace",
        background: bg,
        color: "#1e293b",
      }}
    >
      {/* BLUEPRINT HEADER */}
      <header
        style={{
          background: darkSteel,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Blueprint grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative flex items-center gap-5 px-6 py-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded object-cover flex-shrink-0"
              style={{
                border: "3px solid #ca8a04",
                boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded flex items-center justify-center flex-shrink-0"
              style={{
                background: "#1e3a5f",
                border: "3px solid #ca8a04",
                color: yellow,
                fontSize: "28px",
                fontWeight: 700,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1
              style={{
                color: "#fff",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "1px",
              }}
            >
              {p.name || "YOUR NAME"}
            </h1>
            <div
              style={{ background: yellow, height: "1px", margin: "6px 0" }}
            />
            <div
              className="grid gap-x-4 gap-y-0.5"
              style={{
                color: "#93c5fd",
                fontSize: "8px",
                gridTemplateColumns: "1fr 1fr",
              }}
            >
              {p.email && <span>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && <span>🌍 {p.nationality}</span>}
              {p.dob && <span>📅 {p.dob}</span>}
              {p.cnic && <span>🪪 {p.cnic}</span>}
              {p.fatherName && <span>👤 {p.fatherName}</span>}
              {p.religion && <span>✦ {p.religion}</span>}
            </div>
          </div>
        </div>
        {/* Yellow accent strip */}
        <div style={{ background: yellow, height: "3px" }} />
      </header>

      <div className="flex">
        {/* LEFT */}
        <aside
          className="flex-shrink-0 py-5 px-4"
          style={{
            width: "30%",
            background: "#eff6ff",
            borderRight: "2px solid #bfdbfe",
          }}
        >
          {skills.length > 0 && (
            <div className="mb-5">
              <div
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: yellow,
                  fontSize: "7px",
                  borderBottom: "1px solid #bfdbfe",
                }}
              >
                TECH SKILLS
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2">
                  <div className="flex justify-between mb-0.5">
                    <code style={{ color: darkSteel, fontSize: "8px" }}>
                      {s.name}
                    </code>
                    <span style={{ color: "#64748b", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded overflow-hidden"
                    style={{ background: "#bfdbfe" }}
                  >
                    <div
                      className="h-full"
                      style={{
                        background: `linear-gradient(90deg, ${steel}, #60a5fa)`,
                        width: `${lvl(s.level) * 20}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          {langs.length > 0 && (
            <div>
              <div
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: yellow,
                  fontSize: "7px",
                  borderBottom: "1px solid #bfdbfe",
                }}
              >
                LANGUAGES
              </div>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: darkSteel, fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: "#64748b", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        className="flex-1 h-1.5"
                        style={{
                          background: d <= lvl(l.level) ? steel : "#bfdbfe",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT */}
        <main className="flex-1 p-5">
          {sectionOrder
            .filter(
              (s) => !["personalDetails", "skills", "languages"].includes(s),
            )
            .map((section) => {
              if (section === "qualifications" && qualifications.length > 0)
                return (
                  <section key="qualifications" className="mb-5">
                    <h3
                      className="uppercase tracking-widest font-bold mb-3"
                      style={{ color: yellow, fontSize: "8px" }}
                    >
                      EDUCATION
                    </h3>
                    <div
                      style={{ background: steel, height: "2px" }}
                      className="mb-3"
                    />
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 pl-3"
                        style={{ borderLeft: "3px solid #93c5fd" }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: darkSteel, fontSize: "10px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: steel, fontSize: "9px" }}>
                          {q.institution}
                        </div>
                        <div
                          className="flex gap-3"
                          style={{ color: "#64748b", fontSize: "8px" }}
                        >
                          <span>{q.year}</span>
                          {q.grade && (
                            <span style={{ color: yellow }}>
                              Grade: {q.grade}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </section>
                );
              if (section === "workExperience" && workExperience.length > 0)
                return (
                  <section key="workExperience" className="mb-5">
                    <h3
                      className="uppercase tracking-widest font-bold mb-3"
                      style={{ color: yellow, fontSize: "8px" }}
                    >
                      WORK EXPERIENCE
                    </h3>
                    <div
                      style={{ background: steel, height: "2px" }}
                      className="mb-3"
                    />
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-4">
                        <div className="flex justify-between items-baseline">
                          <span
                            className="font-bold"
                            style={{ color: darkSteel, fontSize: "10px" }}
                          >
                            {w.title}
                          </span>
                          <code style={{ color: "#64748b", fontSize: "8px" }}>
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </code>
                        </div>
                        <div style={{ color: steel, fontSize: "9px" }}>
                          {w.company}
                        </div>
                        {w.description && (
                          <p
                            style={{
                              color: "#374151",
                              fontSize: "8px",
                              lineHeight: 1.5,
                            }}
                            className="mt-1"
                          >
                            {w.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </section>
                );
              if (section === "projects" && projects.length > 0)
                return (
                  <section key="projects" className="mb-5">
                    <h3
                      className="uppercase tracking-widest font-bold mb-3"
                      style={{ color: yellow, fontSize: "8px" }}
                    >
                      PROJECTS
                    </h3>
                    <div
                      style={{ background: steel, height: "2px" }}
                      className="mb-3"
                    />
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-2.5 p-2.5"
                        style={{
                          background: "#eff6ff",
                          border: "1px solid #bfdbfe",
                        }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: darkSteel, fontSize: "9px" }}
                        >
                          {pr.name}
                        </div>
                        {pr.technologies && (
                          <div className="flex flex-wrap gap-1 mt-0.5">
                            {pr.technologies
                              .split(/[,\s]+/)
                              .filter(Boolean)
                              .map((t, ti) => (
                                <code
                                  key={ti}
                                  className="px-1.5 py-0.5 rounded"
                                  style={{
                                    background: "#dbeafe",
                                    color: darkSteel,
                                    fontSize: "7px",
                                  }}
                                >
                                  {t}
                                </code>
                              ))}
                          </div>
                        )}
                        {pr.description && (
                          <p
                            style={{
                              color: "#374151",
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
                            style={{ color: steel, fontSize: "7px" }}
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
        </main>
      </div>
    </div>
  );
}
