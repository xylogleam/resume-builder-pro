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

export default function AcademicScholar({ data, isPrint = false }: Props) {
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
  const forest = "#14532d";
  const emerald = "#15803d";
  const gold = "#b45309";
  const lightGreen = "#f0fdf4";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: lightGreen,
        color: forest,
      }}
    >
      {/* ACADEMIC HEADER — formal and authoritative */}
      <header style={{ background: forest, borderBottom: "4px solid #b45309" }}>
        <div className="flex items-center gap-5 px-6 py-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded object-cover flex-shrink-0"
              style={{
                border: "3px solid #b45309",
                boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded flex items-center justify-center flex-shrink-0"
              style={{
                background: "#166534",
                border: "3px solid #b45309",
                color: "#fbbf24",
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
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "0.5px",
              }}
            >
              {p.name || "Your Name"}
            </h1>
            <div
              style={{ background: "#b45309", height: "1px", margin: "6px 0" }}
            />
            <div
              className="grid gap-x-4 gap-y-0.5"
              style={{
                color: "#86efac",
                fontSize: "8px",
                gridTemplateColumns: "1fr 1fr",
              }}
            >
              {p.email && <span>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && <span>🌍 {p.nationality}</span>}
              {p.dob && <span>📅 DOB: {p.dob}</span>}
              {p.cnic && <span>🪪 CNIC: {p.cnic}</span>}
              {p.fatherName && <span>👤 F/N: {p.fatherName}</span>}
              {p.religion && <span>✦ {p.religion}</span>}
            </div>
          </div>
        </div>
      </header>

      {/* TWO COLUMN */}
      <div className="flex">
        {/* LEFT SIDEBAR */}
        <aside
          className="flex-shrink-0 py-5 px-4"
          style={{
            width: "30%",
            background: "#dcfce7",
            borderRight: "2px solid #bbf7d0",
          }}
        >
          {skills.length > 0 && (
            <div className="mb-5">
              <div
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: gold,
                  fontSize: "7px",
                  borderBottom: "1px solid #bbf7d0",
                }}
              >
                Research Skills
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: forest, fontSize: "8px" }}>
                      {s.name}
                    </span>
                    <span style={{ color: "#6b7280", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: "#bbf7d0" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: emerald,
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
                  color: gold,
                  fontSize: "7px",
                  borderBottom: "1px solid #bbf7d0",
                }}
              >
                Languages
              </div>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: forest, fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: "#6b7280", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        className="flex-1 h-1.5 rounded-sm"
                        style={{
                          background: d <= lvl(l.level) ? emerald : "#bbf7d0",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT MAIN */}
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
                      className="font-bold uppercase tracking-widest mb-3 pb-1"
                      style={{
                        color: forest,
                        fontSize: "9px",
                        borderBottom: "2px solid #bbf7d0",
                      }}
                    >
                      Academic Qualifications
                    </h3>
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 p-2.5 rounded"
                        style={{
                          background: "#fff",
                          border: "1px solid #bbf7d0",
                          borderLeft: "3px solid #15803d",
                        }}
                      >
                        <div className="flex justify-between items-start">
                          <span
                            className="font-bold"
                            style={{ color: forest, fontSize: "10px" }}
                          >
                            {q.degree}
                          </span>
                          <span
                            className="px-2 py-0.5 rounded text-white"
                            style={{ background: gold, fontSize: "7px" }}
                          >
                            {q.year}
                          </span>
                        </div>
                        <div style={{ color: emerald, fontSize: "9px" }}>
                          {q.institution}
                        </div>
                        {q.grade && (
                          <div
                            style={{
                              color: gold,
                              fontSize: "8px",
                              fontStyle: "italic",
                            }}
                          >
                            Grade/Marks: {q.grade}
                          </div>
                        )}
                      </div>
                    ))}
                  </section>
                );
              if (section === "workExperience" && workExperience.length > 0)
                return (
                  <section key="workExperience" className="mb-5">
                    <h3
                      className="font-bold uppercase tracking-widest mb-3 pb-1"
                      style={{
                        color: forest,
                        fontSize: "9px",
                        borderBottom: "2px solid #bbf7d0",
                      }}
                    >
                      Teaching & Research Experience
                    </h3>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-4 pl-3"
                        style={{ borderLeft: "2px solid #86efac" }}
                      >
                        <div className="flex justify-between items-baseline">
                          <span
                            className="font-bold"
                            style={{ color: forest, fontSize: "10px" }}
                          >
                            {w.title}
                          </span>
                          <span
                            style={{
                              color: "#6b7280",
                              fontSize: "8px",
                              whiteSpace: "nowrap",
                              fontStyle: "italic",
                            }}
                          >
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div
                          style={{
                            color: emerald,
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
                              lineHeight: 1.6,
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
                      className="font-bold uppercase tracking-widest mb-3 pb-1"
                      style={{
                        color: forest,
                        fontSize: "9px",
                        borderBottom: "2px solid #bbf7d0",
                      }}
                    >
                      Research & Publications
                    </h3>
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-2.5">
                        <div
                          className="font-bold"
                          style={{ color: forest, fontSize: "9px" }}
                        >
                          {pr.name}
                        </div>
                        {pr.technologies && (
                          <div
                            style={{
                              color: gold,
                              fontSize: "8px",
                              fontStyle: "italic",
                            }}
                          >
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
                            style={{ color: emerald, fontSize: "7px" }}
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
