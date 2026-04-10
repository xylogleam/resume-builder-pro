import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function TokyoTech({ data, isPrint = false }: Props) {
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
  const red = "#DC2626";
  const dark = "#111827";

  const SectionTitle = ({ title }: { title: string }) => (
    <div className="flex items-center gap-3 mb-3">
      <div className="w-1 h-4" style={{ background: red }} />
      <h2
        className="font-bold uppercase tracking-widest"
        style={{ color: dark, fontSize: "8px" }}
      >
        {title}
      </h2>
      <div className="flex-1 h-px" style={{ background: "#e5e7eb" }} />
    </div>
  );

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        background: "#fff",
        color: dark,
      }}
    >
      {/* DARK HEADER */}
      <header style={{ background: dark, borderBottom: "3px solid #DC2626" }}>
        <div className="flex items-center gap-4 px-5 py-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-20 h-20 object-cover flex-shrink-0"
              style={{ border: "2px solid #DC2626" }}
            />
          ) : (
            <div
              className="w-20 h-20 flex items-center justify-center flex-shrink-0"
              style={{
                background: red,
                color: "#fff",
                fontSize: "26px",
                fontWeight: 900,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1
              className="font-black tracking-tight text-white"
              style={{ fontSize: "20px" }}
            >
              {p.name || "Your Name"}
            </h1>
            <div
              className="grid gap-x-4 mt-2"
              style={{
                color: "#9ca3af",
                fontSize: "8px",
                gridTemplateColumns: "1fr 1fr",
              }}
            >
              {p.email && <span>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && <span>🌍 {p.nationality}</span>}
              {p.dob && <span>📅 {p.dob}</span>}
              {p.cnic && <span>🪪 {p.cnic}</span>}
              {p.fatherName && <span>👤 F/N: {p.fatherName}</span>}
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
                  <SectionTitle title="Education" />
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 grid gap-2"
                      style={{ gridTemplateColumns: "80px 1fr" }}
                    >
                      <div style={{ color: "#6b7280", fontSize: "8px" }}>
                        {q.year}
                      </div>
                      <div>
                        <div
                          className="font-semibold"
                          style={{ color: dark, fontSize: "10px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#374151", fontSize: "9px" }}>
                          {q.institution}
                        </div>
                        {q.grade && (
                          <div style={{ color: "#9ca3af", fontSize: "8px" }}>
                            Grade: {q.grade}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </section>
              );
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" className="mb-5">
                  <SectionTitle title="Experience" />
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 grid gap-2"
                      style={{ gridTemplateColumns: "80px 1fr" }}
                    >
                      <div style={{ color: "#6b7280", fontSize: "8px" }}>
                        {w.startDate}
                        {w.endDate ? ` – ${w.endDate}` : ""}
                      </div>
                      <div>
                        <div
                          className="font-semibold"
                          style={{ color: dark, fontSize: "10px" }}
                        >
                          {w.title}
                        </div>
                        <div style={{ color: red, fontSize: "9px" }}>
                          {w.company}
                        </div>
                        {w.description && (
                          <p
                            style={{
                              color: "#6b7280",
                              fontSize: "8px",
                              lineHeight: 1.5,
                            }}
                            className="mt-0.5"
                          >
                            {w.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </section>
              );
            if (section === "skills" && skills.length > 0)
              return (
                <section key="skills" className="mb-5">
                  <SectionTitle title="Skills" />
                  <div className="space-y-2">
                    {skills.map((s, i) => {
                      const p2 =
                        {
                          beginner: 15,
                          elementary: 25,
                          intermediate: 50,
                          "upper-intermediate": 65,
                          advanced: 80,
                          expert: 95,
                          native: 100,
                        }[s.level?.toLowerCase()] ?? 60;
                      return (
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
                            className="h-1.5 rounded"
                            style={{ background: "#f3f4f6" }}
                          >
                            <div
                              className="h-1.5 rounded"
                              style={{
                                background: i % 2 === 0 ? red : dark,
                                width: `${p2}%`,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" className="mb-5">
                  <SectionTitle title="Projects" />
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2.5 p-2 border-l-2"
                      style={{ borderColor: red, background: "#fef2f2" }}
                    >
                      <div
                        className="font-semibold"
                        style={{ color: dark, fontSize: "9px" }}
                      >
                        {pr.name}
                      </div>
                      {pr.technologies && (
                        <div style={{ color: red, fontSize: "8px" }}>
                          {pr.technologies}
                        </div>
                      )}
                      {pr.description && (
                        <p
                          style={{
                            color: "#6b7280",
                            fontSize: "8px",
                            lineHeight: 1.5,
                          }}
                        >
                          {pr.description}
                        </p>
                      )}
                      {pr.link && (
                        <a
                          href={pr.link}
                          style={{ color: red, fontSize: "7px" }}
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
                  <SectionTitle title="Languages" />
                  <div className="flex flex-wrap gap-2">
                    {langs.map((l, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="px-3 py-1 border"
                        style={{
                          borderColor: red,
                          color: "#374151",
                          fontSize: "9px",
                        }}
                      >
                        <span className="font-semibold">{l.name}</span>
                        {l.level && (
                          <span style={{ color: "#9ca3af" }}> · {l.level}</span>
                        )}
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
