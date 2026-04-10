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

export default function MarketingVibrant({ data, isPrint = false }: Props) {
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
  const violet = "#7c3aed";
  const pink = "#db2777";
  const orange = "#ea580c";

  const tagColors = [violet, pink, orange, "#0891b2", "#059669", "#d97706"];

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
        background: "#fff",
        color: "#1e1b4b",
      }}
    >
      {/* BOLD GRADIENT HEADER */}
      <header
        style={{
          background:
            "linear-gradient(135deg, #7c3aed 0%, #db2777 50%, #ea580c 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 40%)",
          }}
        />
        <div className="relative flex items-center gap-5 px-5 py-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-2xl object-cover flex-shrink-0"
              style={{
                border: "3px solid rgba(255,255,255,0.7)",
                boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "rgba(255,255,255,0.2)",
                color: "#fff",
                fontSize: "28px",
                fontWeight: 900,
                border: "3px solid rgba(255,255,255,0.4)",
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
                fontWeight: 900,
                letterSpacing: "-0.5px",
              }}
            >
              {p.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-2"
              style={{ color: "rgba(255,255,255,0.85)", fontSize: "8px" }}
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
        {/* Wavy bottom */}
        <div
          style={{
            background: "linear-gradient(90deg, #7c3aed, #db2777, #ea580c)",
            height: "4px",
          }}
        />
      </header>

      {/* TAG CLOUD FOR SKILLS + Full sections */}
      <div className="p-5">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((section) => {
            if (section === "skills" && skills.length > 0)
              return (
                <section key="skills" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      style={{
                        width: "3px",
                        height: "14px",
                        background: "linear-gradient(180deg, #7c3aed, #db2777)",
                      }}
                    />
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: "#1e1b4b", fontSize: "9px" }}
                    >
                      Skills
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <span
                        key={i}
                        className="px-3 py-1.5 rounded-full font-semibold text-white"
                        style={{
                          background: tagColors[i % tagColors.length],
                          fontSize: "8px",
                        }}
                      >
                        {s.name}
                        {s.level && ` · ${s.level}`}
                      </span>
                    ))}
                  </div>
                </section>
              );
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      style={{
                        width: "3px",
                        height: "14px",
                        background: "linear-gradient(180deg, #7c3aed, #db2777)",
                      }}
                    />
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: "#1e1b4b", fontSize: "9px" }}
                    >
                      Education
                    </h2>
                  </div>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2.5 rounded-xl"
                      style={{
                        background: "#faf5ff",
                        border: "1px solid #ddd6fe",
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#1e1b4b", fontSize: "10px" }}
                        >
                          {q.degree}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full text-white"
                          style={{ background: violet, fontSize: "7px" }}
                        >
                          {q.year}
                        </span>
                      </div>
                      <div style={{ color: violet, fontSize: "9px" }}>
                        {q.institution}
                      </div>
                      {q.grade && (
                        <div style={{ color: pink, fontSize: "8px" }}>
                          Grade: {q.grade}
                        </div>
                      )}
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
                        height: "14px",
                        background: "linear-gradient(180deg, #7c3aed, #db2777)",
                      }}
                    />
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: "#1e1b4b", fontSize: "9px" }}
                    >
                      Experience
                    </h2>
                  </div>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2.5 rounded-xl"
                      style={{
                        background: "#fff7f0",
                        border: "1px solid #fed7aa",
                      }}
                    >
                      <div className="flex justify-between items-baseline">
                        <span
                          className="font-bold"
                          style={{ color: "#1e1b4b", fontSize: "10px" }}
                        >
                          {w.title}
                        </span>
                        <span style={{ color: "#78716c", fontSize: "8px" }}>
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
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      style={{
                        width: "3px",
                        height: "14px",
                        background: "linear-gradient(180deg, #7c3aed, #db2777)",
                      }}
                    />
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: "#1e1b4b", fontSize: "9px" }}
                    >
                      Projects
                    </h2>
                  </div>
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2.5 p-2.5 rounded-xl"
                      style={{
                        background: "#f5f3ff",
                        border: "1px solid #ddd6fe",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#1e1b4b", fontSize: "9px" }}
                      >
                        {pr.name}
                      </div>
                      {pr.technologies && (
                        <div style={{ color: violet, fontSize: "8px" }}>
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
                          style={{ color: pink, fontSize: "7px" }}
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
                    <div
                      style={{
                        width: "3px",
                        height: "14px",
                        background: "linear-gradient(180deg, #7c3aed, #db2777)",
                      }}
                    />
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: "#1e1b4b", fontSize: "9px" }}
                    >
                      Languages
                    </h2>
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
                        className="p-2 rounded-xl"
                        style={{
                          background: "#f5f3ff",
                          border: "1px solid #ddd6fe",
                        }}
                      >
                        <div
                          className="font-semibold"
                          style={{ color: violet, fontSize: "9px" }}
                        >
                          {l.name}
                        </div>
                        <div className="flex gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((d) => (
                            <div
                              key={d}
                              className="flex-1 h-1.5 rounded-full"
                              style={{
                                background:
                                  d <= lvl(l.level)
                                    ? tagColors[i % tagColors.length]
                                    : "#ddd6fe",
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
