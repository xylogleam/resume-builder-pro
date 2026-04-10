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

export default function LondonFinance({ data, isPrint = false }: Props) {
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
  const navy = "#0F172A";
  const amber = "#D97706";
  const lightAmber = "#fffbeb";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#fff",
        color: navy,
      }}
    >
      {/* DARK NAVY HEADER */}
      <header className="p-5" style={{ background: navy }}>
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded object-cover flex-shrink-0"
              style={{ border: "3px solid #D97706" }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded flex items-center justify-center flex-shrink-0"
              style={{
                background: "#1e293b",
                border: "3px solid #D97706",
                color: amber,
                fontSize: "28px",
                fontWeight: 700,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1
              className="font-bold tracking-wide text-white"
              style={{ fontSize: "22px" }}
            >
              {p.name || "Your Name"}
            </h1>
            <div
              className="h-px my-2"
              style={{ background: amber, opacity: 0.6 }}
            />
            <div
              className="flex flex-wrap gap-4"
              style={{ color: "#94a3b8", fontSize: "8px" }}
            >
              {p.email && <span>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && <span>{p.nationality}</span>}
              {p.dob && <span>DOB: {p.dob}</span>}
              {p.cnic && <span>CNIC: {p.cnic}</span>}
              {p.fatherName && <span>F/N: {p.fatherName}</span>}
              {p.religion && <span>{p.religion}</span>}
            </div>
          </div>
        </div>
      </header>

      {/* TWO COLUMN BODY */}
      <div className="flex">
        {/* Left sidebar: skills + languages */}
        <aside
          className="flex-shrink-0 p-4"
          style={{
            width: "30%",
            background: "#f8fafc",
            borderRight: "1px solid #e2e8f0",
          }}
        >
          {skills.length > 0 && (
            <div className="mb-5">
              <div
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: amber,
                  fontSize: "7px",
                  borderBottom: "1px solid #D9770640",
                }}
              >
                Skills
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: navy, fontSize: "8px" }}>
                      {s.name}
                    </span>
                    <span style={{ color: "#6b7280", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        className="flex-1 h-1.5 rounded-sm"
                        style={{
                          background: d <= lvl(s.level) ? amber : "#e2e8f0",
                        }}
                      />
                    ))}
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
                  color: amber,
                  fontSize: "7px",
                  borderBottom: "1px solid #D9770640",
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
                          background: d <= lvl(l.level) ? amber : "#e2e8f0",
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
        <main className="flex-1 p-5">
          {sectionOrder
            .filter(
              (s) => !["personalDetails", "skills", "languages"].includes(s),
            )
            .map((section) => {
              if (section === "qualifications" && qualifications.length > 0)
                return (
                  <section key="qualifications" className="mb-5">
                    <div className="mb-3">
                      <h2
                        className="font-bold uppercase tracking-widest"
                        style={{ color: navy, fontSize: "9px" }}
                      >
                        Education
                      </h2>
                      <div
                        className="h-0.5 mt-1"
                        style={{
                          background:
                            "linear-gradient(90deg, #D97706, transparent)",
                        }}
                      />
                    </div>
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 flex justify-between items-start gap-2"
                      >
                        <div>
                          <div
                            className="font-bold"
                            style={{ color: navy, fontSize: "10px" }}
                          >
                            {q.degree}
                          </div>
                          <div style={{ color: "#475569", fontSize: "9px" }}>
                            {q.institution}
                          </div>
                          {q.grade && (
                            <div style={{ color: "#94a3b8", fontSize: "8px" }}>
                              Grade: {q.grade}
                            </div>
                          )}
                        </div>
                        <div
                          style={{
                            color: "#94a3b8",
                            fontSize: "8px",
                            textAlign: "right",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {q.year}
                        </div>
                      </div>
                    ))}
                  </section>
                );
              if (section === "workExperience" && workExperience.length > 0)
                return (
                  <section key="workExperience" className="mb-5">
                    <div className="mb-3">
                      <h2
                        className="font-bold uppercase tracking-widest"
                        style={{ color: navy, fontSize: "9px" }}
                      >
                        Professional Experience
                      </h2>
                      <div
                        className="h-0.5 mt-1"
                        style={{
                          background:
                            "linear-gradient(90deg, #D97706, transparent)",
                        }}
                      />
                    </div>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-4">
                        <div className="flex justify-between items-baseline">
                          <span
                            className="font-bold"
                            style={{ color: navy, fontSize: "11px" }}
                          >
                            {w.title}
                          </span>
                          <span
                            style={{
                              color: "#94a3b8",
                              fontSize: "8px",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : " – Present"}
                          </span>
                        </div>
                        <div
                          style={{
                            color: amber,
                            fontSize: "9px",
                            fontStyle: "italic",
                          }}
                        >
                          {w.company}
                        </div>
                        {w.description && (
                          <ul className="mt-1.5 space-y-0.5">
                            {w.description
                              .split(/[.\n]/)
                              .filter(Boolean)
                              .slice(0, 3)
                              .map((line, li) => (
                                <li
                                  key={li}
                                  className="flex gap-1.5"
                                  style={{ color: "#475569", fontSize: "8px" }}
                                >
                                  <span style={{ color: amber, flexShrink: 0 }}>
                                    ▸
                                  </span>
                                  {line.trim()}
                                </li>
                              ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </section>
                );
              if (section === "projects" && projects.length > 0)
                return (
                  <section key="projects" className="mb-5">
                    <div className="mb-3">
                      <h2
                        className="font-bold uppercase tracking-widest"
                        style={{ color: navy, fontSize: "9px" }}
                      >
                        Key Projects
                      </h2>
                      <div
                        className="h-0.5 mt-1"
                        style={{
                          background:
                            "linear-gradient(90deg, #D97706, transparent)",
                        }}
                      />
                    </div>
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 p-2.5 rounded"
                        style={{
                          background: lightAmber,
                          border: "1px solid #D9770630",
                        }}
                      >
                        <div
                          className="font-semibold"
                          style={{ color: navy, fontSize: "9px" }}
                        >
                          {pr.name}
                        </div>
                        {pr.technologies && (
                          <div style={{ color: amber, fontSize: "8px" }}>
                            {pr.technologies}
                          </div>
                        )}
                        {pr.description && (
                          <p
                            style={{
                              color: "#475569",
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
                            style={{ color: "#D97706", fontSize: "7px" }}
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
