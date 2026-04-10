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

export default function DubaiLuxury({ data, isPrint = false }: Props) {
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
  const gold = "#B8860B";
  const darkGold = "#8B6914";
  const navy = "#0a1628";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Georgia', 'Palatino', serif",
        background: "#fdfbf5",
        color: navy,
      }}
    >
      {/* LUXURY GOLD HEADER */}
      <header
        style={{
          background: `linear-gradient(135deg, ${navy} 0%, #0d1f3c 60%, #162342 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            background:
              "linear-gradient(90deg, transparent, #B8860B, transparent)",
            height: "2px",
          }}
        />
        <div className="flex items-center gap-5 px-6 py-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover flex-shrink-0"
              style={{
                border: "3px solid #B8860B",
                boxShadow: "0 0 20px rgba(184,134,11,0.4)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: "#162342",
                border: "3px solid #B8860B",
                color: "#B8860B",
                fontSize: "30px",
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
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.5px",
              }}
            >
              {p.name || "Your Name"}
            </h1>
            <div
              style={{
                background: "linear-gradient(90deg, #B8860B, #e5c45a)",
                height: "1px",
                margin: "8px 0",
              }}
            />
            <div
              className="flex flex-wrap gap-4"
              style={{ color: "#94a3b8", fontSize: "8px" }}
            >
              {p.email && <span>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && (
                <span style={{ color: gold }}>✦ {p.nationality}</span>
              )}
              {p.dob && <span>DOB: {p.dob}</span>}
              {p.cnic && <span>CNIC: {p.cnic}</span>}
              {p.fatherName && <span>F/N: {p.fatherName}</span>}
              {p.religion && <span>{p.religion}</span>}
            </div>
          </div>
        </div>
        <div
          style={{
            background:
              "linear-gradient(90deg, transparent, #B8860B, transparent)",
            height: "1px",
          }}
        />
      </header>

      {/* TWO COLUMN BODY */}
      <div className="flex" style={{ minHeight: "calc(100% - 120px)" }}>
        {/* Left sidebar */}
        <aside
          className="flex-shrink-0 py-5 px-4"
          style={{
            width: "30%",
            background: "#f5f0e8",
            borderRight: "2px solid #B8860B33",
          }}
        >
          {skills.length > 0 && (
            <div className="mb-5">
              <div
                className="uppercase tracking-widest font-bold mb-3 pb-1"
                style={{
                  color: gold,
                  fontSize: "7px",
                  borderBottom: "1px solid #B8860B60",
                }}
              >
                Core Skills
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: navy, fontSize: "8px" }}>
                      {s.name}
                    </span>
                    <span style={{ color: darkGold, fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="h-1 rounded-full overflow-hidden"
                    style={{ background: "#d4c89a" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #B8860B, #e5c45a)",
                        width: `${lvl(s.level) * 20}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {langs.length > 0 && (
            <div className="mb-5">
              <div
                className="uppercase tracking-widest font-bold mb-3 pb-1"
                style={{
                  color: gold,
                  fontSize: "7px",
                  borderBottom: "1px solid #B8860B60",
                }}
              >
                Languages
              </div>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: navy, fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: darkGold, fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        className="flex-1 h-1.5 rounded-sm"
                        style={{
                          background: d <= lvl(l.level) ? gold : "#d4c89a",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Right main */}
        <main className="flex-1 py-5 px-5">
          {sectionOrder
            .filter(
              (s) => !["personalDetails", "skills", "languages"].includes(s),
            )
            .map((section) => {
              if (section === "qualifications" && qualifications.length > 0)
                return (
                  <section key="qualifications" className="mb-5">
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        style={{
                          width: "3px",
                          height: "16px",
                          background: gold,
                        }}
                      />
                      <h2
                        className="font-bold uppercase tracking-widest"
                        style={{ color: navy, fontSize: "9px" }}
                      >
                        Education
                      </h2>
                    </div>
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 pl-3"
                        style={{ borderLeft: "2px solid #B8860B50" }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: navy, fontSize: "10px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: darkGold, fontSize: "9px" }}>
                          {q.institution}
                        </div>
                        <div
                          className="flex gap-3"
                          style={{ color: "#6b7280", fontSize: "8px" }}
                        >
                          <span>{q.year}</span>
                          {q.grade && (
                            <span style={{ color: gold }}>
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
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        style={{
                          width: "3px",
                          height: "16px",
                          background: gold,
                        }}
                      />
                      <h2
                        className="font-bold uppercase tracking-widest"
                        style={{ color: navy, fontSize: "9px" }}
                      >
                        Professional Experience
                      </h2>
                    </div>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-4">
                        <div className="flex justify-between items-baseline">
                          <span
                            className="font-bold"
                            style={{ color: navy, fontSize: "10px" }}
                          >
                            {w.title}
                          </span>
                          <span
                            style={{
                              color: "#9ca3af",
                              fontSize: "8px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div
                          style={{
                            color: gold,
                            fontSize: "9px",
                            fontStyle: "italic",
                          }}
                        >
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
                    <div className="flex items-center gap-2 mb-3">
                      <div
                        style={{
                          width: "3px",
                          height: "16px",
                          background: gold,
                        }}
                      />
                      <h2
                        className="font-bold uppercase tracking-widest"
                        style={{ color: navy, fontSize: "9px" }}
                      >
                        Projects
                      </h2>
                    </div>
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 p-2.5 rounded"
                        style={{
                          background: "#fdf8ec",
                          border: "1px solid #B8860B40",
                        }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: navy, fontSize: "9px" }}
                        >
                          {pr.name}
                        </div>
                        {pr.technologies && (
                          <div style={{ color: gold, fontSize: "8px" }}>
                            {pr.technologies}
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
                            style={{ color: darkGold, fontSize: "7px" }}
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
      <div
        style={{
          background: "linear-gradient(90deg, #0a1628, #162342)",
          height: "3px",
        }}
      />
    </div>
  );
}
