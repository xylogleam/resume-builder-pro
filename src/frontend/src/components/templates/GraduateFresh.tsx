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

export default function GraduateFresh({ data, isPrint = false }: Props) {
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
  const emerald = "#059669";
  const darkEm = "#047857";
  const yellow = "#d97706";
  const lightEm = "#ecfdf5";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        background: "#f0fdf4",
        color: "#1a2e1a",
      }}
    >
      {/* ENERGETIC GRADIENT HEADER */}
      <header
        style={{
          background: `linear-gradient(135deg, ${darkEm} 0%, ${emerald} 60%, #34d399 100%)`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
          style={{ background: "#fff", transform: "translate(30%, -30%)" }}
        />
        <div
          className="absolute bottom-0 right-12 w-16 h-16 rounded-full opacity-15"
          style={{ background: "#fff", transform: "translateY(40%)" }}
        />
        <div className="relative flex items-center gap-4 px-5 py-5">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover flex-shrink-0"
              style={{
                border: "4px solid #fff",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center flex-shrink-0"
              style={{
                background: "#fff",
                color: emerald,
                fontSize: "30px",
                fontWeight: 900,
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1 style={{ color: "#fff", fontSize: "22px", fontWeight: 900 }}>
              {p.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1.5"
              style={{ color: "rgba(255,255,255,0.85)", fontSize: "8px" }}
            >
              {p.email && <span>✉ {p.email}</span>}
              {p.phone && <span>☎ {p.phone}</span>}
              {p.nationality && <span>🌍 {p.nationality}</span>}
              {p.dob && <span>📅 DOB: {p.dob}</span>}
              {p.cnic && <span>🪪 {p.cnic}</span>}
              {p.fatherName && <span>👤 F/N: {p.fatherName}</span>}
              {p.religion && <span>{p.religion}</span>}
            </div>
          </div>
        </div>
        {/* Decorative wave-like bottom */}
        <div
          style={{
            height: "6px",
            background:
              "linear-gradient(90deg, #fff 0%, rgba(255,255,255,0.3) 50%, #fff 100%)",
            opacity: 0.15,
          }}
        />
      </header>

      <div className="p-5">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((section) => {
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ fontSize: "14px" }}>🎓</span>
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: darkEm, fontSize: "9px" }}
                    >
                      Education
                    </h2>
                    <div
                      className="flex-1 h-0.5 rounded"
                      style={{
                        background:
                          "linear-gradient(90deg, #059669, transparent)",
                      }}
                    />
                  </div>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-3 rounded-xl"
                      style={{
                        background: lightEm,
                        border: "2px solid #059669",
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-black"
                          style={{ color: darkEm, fontSize: "10px" }}
                        >
                          {q.degree}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full font-bold text-white"
                          style={{ background: emerald, fontSize: "7px" }}
                        >
                          {q.year}
                        </span>
                      </div>
                      <div
                        className="font-semibold"
                        style={{ color: emerald, fontSize: "9px" }}
                      >
                        {q.institution}
                      </div>
                      {q.grade && (
                        <div style={{ color: yellow, fontSize: "8px" }}>
                          ⭐ Grade: {q.grade}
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
                    <span style={{ fontSize: "14px" }}>💼</span>
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: darkEm, fontSize: "9px" }}
                    >
                      Experience
                    </h2>
                    <div
                      className="flex-1 h-0.5 rounded"
                      style={{
                        background:
                          "linear-gradient(90deg, #059669, transparent)",
                      }}
                    />
                  </div>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2.5 rounded-lg"
                      style={{
                        background: "#fff7ed",
                        border: "1px solid #fde68a",
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#78350f", fontSize: "10px" }}
                        >
                          {w.title}
                        </span>
                        <span style={{ color: yellow, fontSize: "8px" }}>
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : ""}
                        </span>
                      </div>
                      <div
                        style={{
                          color: emerald,
                          fontWeight: 600,
                          fontSize: "9px",
                        }}
                      >
                        {w.company}
                      </div>
                      {w.description && (
                        <p
                          style={{
                            color: "#57534e",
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
            if (section === "skills" && skills.length > 0)
              return (
                <section key="skills" className="mb-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span style={{ fontSize: "14px" }}>✨</span>
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: darkEm, fontSize: "9px" }}
                    >
                      Skills
                    </h2>
                    <div
                      className="flex-1 h-0.5 rounded"
                      style={{
                        background:
                          "linear-gradient(90deg, #059669, transparent)",
                      }}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s, i) => {
                      const colors = [
                        emerald,
                        yellow,
                        "#7c3aed",
                        "#dc2626",
                        "#0284c7",
                        "#b45309",
                      ];
                      return (
                        // biome-ignore lint/suspicious/noArrayIndexKey: stable
                        <span
                          key={i}
                          className="px-3 py-1.5 rounded-full font-bold text-white"
                          style={{
                            background: colors[i % colors.length],
                            fontSize: "8px",
                          }}
                        >
                          {s.name}
                          {s.level ? ` · ${s.level}` : ""}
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
                    <span style={{ fontSize: "14px" }}>🚀</span>
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: darkEm, fontSize: "9px" }}
                    >
                      Projects
                    </h2>
                    <div
                      className="flex-1 h-0.5 rounded"
                      style={{
                        background:
                          "linear-gradient(90deg, #059669, transparent)",
                      }}
                    />
                  </div>
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2.5 p-2.5 rounded-lg"
                      style={{
                        background: lightEm,
                        border: "1px solid #6ee7b7",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: darkEm, fontSize: "9px" }}
                      >
                        {pr.name}
                      </div>
                      {pr.technologies && (
                        <div
                          style={{
                            color: emerald,
                            fontSize: "8px",
                            fontWeight: 600,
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
                          style={{ color: darkEm, fontSize: "7px" }}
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
                    <span style={{ fontSize: "14px" }}>🌍</span>
                    <h2
                      className="font-black uppercase tracking-widest"
                      style={{ color: darkEm, fontSize: "9px" }}
                    >
                      Languages
                    </h2>
                    <div
                      className="flex-1 h-0.5 rounded"
                      style={{
                        background:
                          "linear-gradient(90deg, #059669, transparent)",
                      }}
                    />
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
                        className="p-2 rounded-lg"
                        style={{
                          background: "#fff",
                          border: "1px solid #6ee7b7",
                        }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: darkEm, fontSize: "9px" }}
                        >
                          {l.name}
                        </div>
                        <div className="flex gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((d) => (
                            <div
                              key={d}
                              className="flex-1 h-1.5 rounded-sm"
                              style={{
                                background:
                                  d <= lvl(l.level) ? emerald : "#d1fae5",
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
