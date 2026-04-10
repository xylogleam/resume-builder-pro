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

export default function NewYorkCreative({ data, isPrint = false }: Props) {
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
  const orange = "#ea580c";
  const dark = "#1c1917";
  const light = "#fff7ed";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        background: "#fff",
        color: dark,
      }}
    >
      <div style={{ background: orange, height: "6px" }} />
      <header className="px-6 py-5" style={{ background: dark }}>
        <div className="flex items-center gap-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover flex-shrink-0"
              style={{ border: "3px solid #ea580c" }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: "#292524",
                border: "3px solid #ea580c",
                color: orange,
                fontSize: "28px",
                fontWeight: 900,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1
              style={{
                color: "#fff",
                fontSize: "22px",
                fontWeight: 900,
                letterSpacing: "-0.5px",
              }}
            >
              {p.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-2"
              style={{ color: "#a8a29e", fontSize: "8px" }}
            >
              {p.email && <span style={{ color: orange }}>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && <span>{p.nationality}</span>}
              {p.dob && <span>📅 {p.dob}</span>}
              {p.cnic && <span>🪪 {p.cnic}</span>}
              {p.fatherName && <span>👤 F/N: {p.fatherName}</span>}
              {p.religion && <span>{p.religion}</span>}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside
          className="flex-shrink-0 py-5 px-4"
          style={{ width: "30%", background: light }}
        >
          {skills.length > 0 && (
            <div className="mb-5">
              <div
                className="font-black uppercase tracking-wider mb-3 pb-1"
                style={{
                  color: orange,
                  fontSize: "8px",
                  borderBottom: "2px solid #ea580c",
                }}
              >
                Skills
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2">
                  <div className="flex justify-between mb-0.5">
                    <span
                      style={{ color: dark, fontSize: "8px", fontWeight: 600 }}
                    >
                      {s.name}
                    </span>
                    <span style={{ color: "#78716c", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: "#e7e5e4" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: orange,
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
                className="font-black uppercase tracking-wider mb-3 pb-1"
                style={{
                  color: orange,
                  fontSize: "8px",
                  borderBottom: "2px solid #ea580c",
                }}
              >
                Languages
              </div>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2">
                  <div className="flex justify-between mb-0.5">
                    <span
                      style={{ color: dark, fontSize: "8px", fontWeight: 600 }}
                    >
                      {l.name}
                    </span>
                    <span style={{ color: "#78716c", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        className="flex-1 h-1.5 rounded-sm"
                        style={{
                          background: d <= lvl(l.level) ? orange : "#e7e5e4",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        <main className="flex-1 p-5">
          {sectionOrder
            .filter(
              (s) => !["personalDetails", "skills", "languages"].includes(s),
            )
            .map((section) => {
              if (section === "qualifications" && qualifications.length > 0)
                return (
                  <section key="qualifications" className="mb-5">
                    <h2
                      className="font-black uppercase tracking-wider mb-3 pb-1"
                      style={{
                        color: dark,
                        fontSize: "9px",
                        borderBottom: "2px solid #ea580c",
                      }}
                    >
                      Education
                    </h2>
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 pl-3"
                        style={{ borderLeft: "3px solid #fed7aa" }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: dark, fontSize: "10px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: orange, fontSize: "9px" }}>
                          {q.institution}
                        </div>
                        <div
                          className="flex gap-3"
                          style={{ color: "#78716c", fontSize: "8px" }}
                        >
                          <span>{q.year}</span>
                          {q.grade && (
                            <span style={{ color: "#92400e" }}>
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
                    <h2
                      className="font-black uppercase tracking-wider mb-3 pb-1"
                      style={{
                        color: dark,
                        fontSize: "9px",
                        borderBottom: "2px solid #ea580c",
                      }}
                    >
                      Experience
                    </h2>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-4">
                        <div className="flex justify-between items-baseline">
                          <span
                            className="font-bold"
                            style={{ color: dark, fontSize: "11px" }}
                          >
                            {w.title}
                          </span>
                          <span
                            style={{
                              color: "#78716c",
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
                            color: orange,
                            fontSize: "9px",
                            fontWeight: 600,
                          }}
                        >
                          {w.company}
                        </div>
                        {w.description && (
                          <p
                            style={{
                              color: "#44403c",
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
                    <h2
                      className="font-black uppercase tracking-wider mb-3 pb-1"
                      style={{
                        color: dark,
                        fontSize: "9px",
                        borderBottom: "2px solid #ea580c",
                      }}
                    >
                      Projects
                    </h2>
                    {projects.map((pr, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-2.5 p-2.5"
                        style={{
                          background: light,
                          borderLeft: "3px solid #ea580c",
                        }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: dark, fontSize: "9px" }}
                        >
                          {pr.name}
                        </div>
                        {pr.technologies && (
                          <div style={{ color: orange, fontSize: "8px" }}>
                            {pr.technologies}
                          </div>
                        )}
                        {pr.description && (
                          <p
                            style={{
                              color: "#44403c",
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
                            style={{ color: "#92400e", fontSize: "7px" }}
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
