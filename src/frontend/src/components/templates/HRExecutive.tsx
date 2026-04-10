import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function HRExecutive({ data, isPrint = false }: Props) {
  const {
    personalDetails,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    sectionOrder,
    profilePictureUrl,
  } = data;
  const langs: Language[] = languages ?? [];
  const base = isPrint ? "text-[11px]" : "text-[10px] sm:text-[11px]";

  const levelPercent: Record<string, number> = {
    beginner: 20,
    elementary: 35,
    intermediate: 55,
    "upper-intermediate": 70,
    advanced: 85,
    expert: 95,
    native: 100,
  };

  const SectionTitle = ({ title }: { title: string }) => (
    <div className="flex items-center gap-2 mb-3">
      <div
        className="w-3 h-3 rounded-full flex-shrink-0"
        style={{ background: "#15803D" }}
      />
      <h2
        className="text-[9px] font-bold uppercase tracking-widest"
        style={{ color: "#14532d" }}
      >
        {title}
      </h2>
      <div className="flex-1 h-px" style={{ background: "#bbf7d0" }} />
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" className="mb-5">
          <SectionTitle title="Education" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2 flex gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0"
                style={{ background: "#15803D" }}
              >
                🎓
              </div>
              <div>
                <div className="font-semibold" style={{ color: "#14532d" }}>
                  {q.degree}
                </div>
                <div style={{ color: "#15803D" }}>
                  {q.institution}
                  {q.grade ? ` · ${q.grade}` : ""}
                </div>
                {q.year && (
                  <div style={{ color: "#6b7280", fontSize: "9px" }}>
                    {q.year}
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-5">
          <SectionTitle title="Experience" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 p-3 rounded-lg"
              style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold" style={{ color: "#14532d" }}>
                  {w.title}
                </span>
                <span
                  className="text-[8px] px-2 py-0.5 rounded-full"
                  style={{
                    background: "#dcfce7",
                    color: "#15803D",
                    border: "1px solid #86efac",
                  }}
                >
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div className="font-medium" style={{ color: "#15803D" }}>
                {w.company}
              </div>
              {w.description && (
                <p
                  className="mt-1 leading-relaxed"
                  style={{ color: "#374151" }}
                >
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="skills" className="mb-5">
          <SectionTitle title="Competencies" />
          <div className="space-y-2">
            {skills.map((s, i) => {
              const pct = levelPercent[s.level?.toLowerCase()] ?? 60;
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="flex items-center gap-2">
                  <span
                    className="w-24 flex-shrink-0"
                    style={{ color: "#14532d" }}
                  >
                    {s.name}
                  </span>
                  <div
                    className="flex-1 h-2 rounded-full"
                    style={{ background: "#dcfce7" }}
                  >
                    <div
                      className="h-2 rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: "linear-gradient(90deg, #15803D, #4ade80)",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-5">
          <SectionTitle title="HR Initiatives & Projects" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2 flex gap-2">
              <div
                className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 text-white"
                style={{ background: "#15803D", fontSize: "9px" }}
              >
                ✓
              </div>
              <div>
                <div className="font-semibold" style={{ color: "#14532d" }}>
                  {p.name}
                </div>
                {p.technologies && (
                  <div style={{ color: "#15803D", fontSize: "9px" }}>
                    {p.technologies}
                  </div>
                )}
                {p.description && (
                  <p style={{ color: "#374151" }}>{p.description}</p>
                )}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    languages:
      langs.length > 0 ? (
        <section key="languages" className="mb-5">
          <SectionTitle title="Languages" />
          <div className="flex flex-wrap gap-2">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-3 py-1 rounded-full text-[9px]"
                style={{
                  background: "#dcfce7",
                  border: "1px solid #86efac",
                  color: "#14532d",
                }}
              >
                <span className="font-semibold">{l.name}</span>
                {l.level && (
                  <span style={{ color: "#15803D" }}> · {l.level}</span>
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,
  };

  return (
    <div
      className={`${base} w-full h-full flex`}
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        background: "#fff",
        color: "#14532d",
      }}
    >
      {/* Sidebar */}
      <aside
        className="flex-shrink-0 p-5 flex flex-col"
        style={{
          width: "30%",
          background: "linear-gradient(180deg, #14532d, #15803D)",
          color: "#fff",
        }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover mx-auto mb-3 block"
            style={{ border: "3px solid rgba(255,255,255,0.4)" }}
          />
        ) : (
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-black mx-auto mb-3"
            style={{
              background: "rgba(255,255,255,0.15)",
              border: "3px solid rgba(255,255,255,0.4)",
            }}
          >
            {(personalDetails.name || "?")[0]?.toUpperCase()}
          </div>
        )}
        <h1 className="text-base font-bold text-center text-white leading-tight mb-2">
          {personalDetails.name || "Your Name"}
        </h1>
        <div
          className="h-px mb-3"
          style={{ background: "rgba(255,255,255,0.3)" }}
        />
        <div
          className="space-y-1 text-[9px]"
          style={{ color: "rgba(255,255,255,0.8)" }}
        >
          {personalDetails.email && <div>✉ {personalDetails.email}</div>}
          {personalDetails.phone && <div>✆ {personalDetails.phone}</div>}
          {personalDetails.nationality && (
            <div>⊕ {personalDetails.nationality}</div>
          )}
          {personalDetails.dob && <div>📅 {personalDetails.dob}</div>}
          {personalDetails.fatherName && (
            <div>👤 {personalDetails.fatherName}</div>
          )}
          {personalDetails.cnic && <div>🪪 {personalDetails.cnic}</div>}
          {personalDetails.religion && <div>☽ {personalDetails.religion}</div>}
        </div>
      </aside>
      {/* Main */}
      <main className="flex-1 p-5">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </main>
    </div>
  );
}
