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
const pct = (l: string) =>
  ({
    beginner: 15,
    elementary: 25,
    intermediate: 50,
    "upper-intermediate": 65,
    advanced: 80,
    expert: 95,
    native: 100,
  })[l?.toLowerCase()] ?? 60;

export default function SiliconValley({ data, isPrint = false }: Props) {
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
  const blue = "#2563EB";
  const darkBlue = "#1e3a8a";
  const lightBlue = "#eff6ff";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'-apple-system', 'Inter', sans-serif",
        background: "#fff",
        color: "#111827",
      }}
    >
      {/* MINIMAL TECH HEADER */}
      <header
        className="px-6 pt-5 pb-4"
        style={{ borderBottom: "3px solid #2563EB" }}
      >
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
              style={{ border: "2px solid #2563EB" }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{
                background: blue,
                color: "#fff",
                fontSize: "26px",
                fontWeight: 900,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1 style={{ color: darkBlue, fontSize: "22px", fontWeight: 700 }}>
              {p.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1"
              style={{ color: "#6b7280", fontSize: "8px" }}
            >
              {p.email && <span style={{ color: blue }}>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && <span>🌍 {p.nationality}</span>}
              {p.dob && <span>📅 {p.dob}</span>}
              {p.cnic && <span>ID: {p.cnic}</span>}
              {p.fatherName && <span>F/N: {p.fatherName}</span>}
              {p.religion && <span>{p.religion}</span>}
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
                  <div className="mb-3">
                    <h2
                      className="uppercase tracking-widest font-semibold"
                      style={{ color: blue, fontSize: "8px" }}
                    >
                      Education
                    </h2>
                    <div className="h-0.5 mt-1" style={{ background: blue }} />
                  </div>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 flex justify-between items-start gap-2"
                    >
                      <div>
                        <div
                          className="font-semibold"
                          style={{ color: darkBlue, fontSize: "10px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#374151", fontSize: "9px" }}>
                          {q.institution}
                          {q.grade ? ` · ${q.grade}` : ""}
                        </div>
                      </div>
                      <div
                        style={{
                          color: "#6b7280",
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
                      className="uppercase tracking-widest font-semibold"
                      style={{ color: blue, fontSize: "8px" }}
                    >
                      Experience
                    </h2>
                    <div className="h-0.5 mt-1" style={{ background: blue }} />
                  </div>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-4">
                      <div className="flex justify-between items-start">
                        <span
                          className="font-semibold"
                          style={{ color: darkBlue, fontSize: "11px" }}
                        >
                          {w.title}
                        </span>
                        <span
                          style={{
                            color: "#6b7280",
                            fontSize: "8px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : " – Present"}
                        </span>
                      </div>
                      <div style={{ color: blue, fontSize: "9px" }}>
                        {w.company}
                      </div>
                      {w.description && (
                        <ul className="mt-1 space-y-0.5">
                          {w.description
                            .split(/[.\n]/)
                            .filter((s) => s.trim())
                            .slice(0, 3)
                            .map((line, li) => (
                              <li
                                key={li}
                                className="flex gap-1.5"
                                style={{ color: "#4b5563", fontSize: "8px" }}
                              >
                                <span style={{ color: blue, flexShrink: 0 }}>
                                  →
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
            if (section === "skills" && skills.length > 0)
              return (
                <section key="skills" className="mb-5">
                  <div className="mb-3">
                    <h2
                      className="uppercase tracking-widest font-semibold"
                      style={{ color: blue, fontSize: "8px" }}
                    >
                      Tech Stack
                    </h2>
                    <div className="h-0.5 mt-1" style={{ background: blue }} />
                  </div>
                  <div className="space-y-2">
                    {skills.map((s, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i}>
                        <div className="flex justify-between mb-0.5">
                          <span style={{ color: "#374151", fontSize: "9px" }}>
                            {s.name}
                          </span>
                          <span style={{ color: "#9ca3af", fontSize: "8px" }}>
                            {s.level}
                          </span>
                        </div>
                        <div
                          className="h-1.5 rounded overflow-hidden"
                          style={{ background: lightBlue }}
                        >
                          <div
                            className="h-full rounded"
                            style={{
                              background: blue,
                              width: `${pct(s.level)}%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" className="mb-5">
                  <div className="mb-3">
                    <h2
                      className="uppercase tracking-widest font-semibold"
                      style={{ color: blue, fontSize: "8px" }}
                    >
                      Projects
                    </h2>
                    <div className="h-0.5 mt-1" style={{ background: blue }} />
                  </div>
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2.5 rounded"
                      style={{
                        background: lightBlue,
                        border: "1px solid #bfdbfe",
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-semibold"
                          style={{ color: darkBlue, fontSize: "10px" }}
                        >
                          {pr.name}
                        </span>
                        {pr.link && (
                          <a
                            href={pr.link}
                            style={{ color: blue, fontSize: "7px" }}
                          >
                            ↗ Link
                          </a>
                        )}
                      </div>
                      {pr.technologies && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {pr.technologies
                            .split(/[,\s]+/)
                            .filter(Boolean)
                            .map((t, ti) => (
                              <code
                                key={ti}
                                className="px-1.5 py-0.5 rounded"
                                style={{
                                  background: "#dbeafe",
                                  color: darkBlue,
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
                            color: "#4b5563",
                            fontSize: "8px",
                            lineHeight: 1.5,
                          }}
                          className="mt-1"
                        >
                          {pr.description}
                        </p>
                      )}
                    </div>
                  ))}
                </section>
              );
            if (section === "languages" && langs.length > 0)
              return (
                <section key="languages" className="mb-5">
                  <div className="mb-3">
                    <h2
                      className="uppercase tracking-widest font-semibold"
                      style={{ color: blue, fontSize: "8px" }}
                    >
                      Languages
                    </h2>
                    <div className="h-0.5 mt-1" style={{ background: blue }} />
                  </div>
                  <div
                    className="grid gap-2"
                    style={{
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(120px, 1fr))",
                    }}
                  >
                    {langs.map((l, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="p-2 rounded"
                        style={{
                          background: lightBlue,
                          border: "1px solid #bfdbfe",
                        }}
                      >
                        <div
                          className="font-semibold"
                          style={{ color: darkBlue, fontSize: "9px" }}
                        >
                          {l.name}
                        </div>
                        <div className="flex gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((d) => (
                            <div
                              key={d}
                              className="flex-1 h-1 rounded-sm"
                              style={{
                                background:
                                  d <= lvl(l.level) ? blue : "#bfdbfe",
                              }}
                            />
                          ))}
                        </div>
                        <div
                          style={{ color: "#6b7280", fontSize: "7px" }}
                          className="mt-0.5"
                        >
                          {l.level}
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
