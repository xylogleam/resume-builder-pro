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

export default function MedicalPro({ data, isPrint = false }: Props) {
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
  const medBlue = "#0369a1";
  const darkBlue = "#0c4a6e";
  const lightBlue = "#f0f9ff";
  const tealAccent = "#0891b2";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Arial', 'Helvetica', sans-serif",
        background: "#fff",
        color: "#0c1a26",
      }}
    >
      {/* MEDICAL HEADER — clean and clinical */}
      <header
        style={{
          background: `linear-gradient(135deg, ${darkBlue} 0%, ${medBlue} 70%, ${tealAccent} 100%)`,
        }}
      >
        <div className="flex items-center gap-5 px-6 py-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover flex-shrink-0"
              style={{
                border: "3px solid rgba(255,255,255,0.7)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                fontSize: "28px",
                fontWeight: 700,
                border: "3px solid rgba(255,255,255,0.4)",
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1 style={{ color: "#fff", fontSize: "22px", fontWeight: 700 }}>
              {p.name || "Your Name"}
            </h1>
            <div
              style={{
                background: "rgba(255,255,255,0.3)",
                height: "1px",
                margin: "6px 0",
              }}
            />
            <div
              className="grid gap-x-4 gap-y-0.5"
              style={{
                color: "rgba(255,255,255,0.85)",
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

      {/* BODY */}
      <div className="flex">
        {/* LEFT sidebar */}
        <aside
          className="flex-shrink-0 py-5 px-4"
          style={{
            width: "30%",
            background: lightBlue,
            borderRight: "2px solid #bae6fd",
          }}
        >
          {skills.length > 0 && (
            <div className="mb-5">
              <div
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: medBlue,
                  fontSize: "7px",
                  borderBottom: "1px solid #bae6fd",
                }}
              >
                Clinical Skills
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: darkBlue, fontSize: "8px" }}>
                      {s.name}
                    </span>
                    <span style={{ color: "#64748b", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: "#bae6fd" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: medBlue,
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
                  color: medBlue,
                  fontSize: "7px",
                  borderBottom: "1px solid #bae6fd",
                }}
              >
                Languages
              </div>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: darkBlue, fontSize: "8px" }}>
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
                        className="flex-1 h-1.5 rounded-sm"
                        style={{
                          background: d <= lvl(l.level) ? medBlue : "#bae6fd",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* RIGHT main */}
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
                        color: medBlue,
                        fontSize: "8px",
                        borderBottom: "2px solid #bae6fd",
                      }}
                    >
                      Academic Qualifications
                    </h3>
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-3 flex gap-2.5">
                        <div className="flex flex-col items-center flex-shrink-0 mt-1">
                          <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: medBlue }}
                          />
                          {i < qualifications.length - 1 && (
                            <div
                              className="w-px flex-1 mt-0.5"
                              style={{ background: "#bae6fd" }}
                            />
                          )}
                        </div>
                        <div className="pb-2">
                          <div
                            className="font-bold"
                            style={{ color: darkBlue, fontSize: "10px" }}
                          >
                            {q.degree}
                          </div>
                          <div style={{ color: tealAccent, fontSize: "9px" }}>
                            {q.institution}
                          </div>
                          <div
                            className="flex gap-3"
                            style={{ color: "#64748b", fontSize: "8px" }}
                          >
                            <span>{q.year}</span>
                            {q.grade && (
                              <span style={{ color: medBlue }}>
                                Grade: {q.grade}
                              </span>
                            )}
                          </div>
                        </div>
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
                        color: medBlue,
                        fontSize: "8px",
                        borderBottom: "2px solid #bae6fd",
                      }}
                    >
                      Clinical Experience
                    </h3>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-4 p-2.5 rounded"
                        style={{
                          background: lightBlue,
                          borderLeft: "3px solid #0369a1",
                        }}
                      >
                        <div className="flex justify-between items-baseline">
                          <span
                            className="font-bold"
                            style={{ color: darkBlue, fontSize: "10px" }}
                          >
                            {w.title}
                          </span>
                          <span
                            style={{
                              color: "#64748b",
                              fontSize: "8px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div style={{ color: tealAccent, fontSize: "9px" }}>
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
                      className="font-bold uppercase tracking-widest mb-3 pb-1"
                      style={{
                        color: medBlue,
                        fontSize: "8px",
                        borderBottom: "2px solid #bae6fd",
                      }}
                    >
                      Research & Projects
                    </h3>
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-2.5">
                        <div
                          className="font-bold"
                          style={{ color: darkBlue, fontSize: "9px" }}
                        >
                          {pr.name}
                        </div>
                        {pr.technologies && (
                          <div
                            style={{
                              color: tealAccent,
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
                            style={{ color: medBlue, fontSize: "7px" }}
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
