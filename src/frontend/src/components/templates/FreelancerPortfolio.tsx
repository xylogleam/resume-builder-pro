import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function FreelancerPortfolio({ data, isPrint = false }: Props) {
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

  const STACK_COLORS: Record<string, string> = {
    react: "#61dafb",
    javascript: "#f7df1e",
    typescript: "#3178c6",
    python: "#3776ab",
    node: "#339933",
    css: "#1572b6",
    html: "#e34f26",
    figma: "#f24e1e",
    vue: "#42b883",
    angular: "#dd0031",
  };

  const getStackColor = (tech: string) => {
    const key = tech.toLowerCase().replace(/[^a-z]/g, "");
    return STACK_COLORS[key] || "#6b7280";
  };

  const SectionTitle = ({ title }: { title: string }) => (
    <div className="mb-3">
      <h2
        className="text-[10px] font-black uppercase tracking-widest"
        style={{ color: "#111827" }}
      >
        {title}
      </h2>
      <div
        className="h-0.5 mt-1 rounded"
        style={{
          background: "linear-gradient(90deg, #111827 40%, transparent)",
        }}
      />
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-5">
          <SectionTitle title="Portfolio" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-4 p-3 rounded-lg"
              style={{ background: "#f9fafb", border: "1px solid #e5e7eb" }}
            >
              <div className="flex justify-between items-start">
                <span
                  className="font-black text-[11px]"
                  style={{ color: "#111827" }}
                >
                  {p.name}
                </span>
                {p.link && (
                  <a
                    href={p.link}
                    className="text-[8px] px-2 py-0.5 rounded font-bold"
                    style={{ background: "#111827", color: "#fff" }}
                  >
                    ↗ View
                  </a>
                )}
              </div>
              {p.description && (
                <p className="mt-1" style={{ color: "#4b5563" }}>
                  {p.description}
                </p>
              )}
              {p.technologies && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {p.technologies
                    .split(/[,\s]+/)
                    .filter(Boolean)
                    .map((t, ti) => (
                      <code
                        key={ti}
                        className="text-[8px] px-1.5 py-0.5 rounded font-bold text-white"
                        style={{ background: getStackColor(t) }}
                      >
                        {t}
                      </code>
                    ))}
                </div>
              )}
            </div>
          ))}
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="skills" className="mb-5">
          <SectionTitle title="Tech Stack" />
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-1 rounded text-[9px] font-bold text-white"
                style={{ background: getStackColor(s.name) }}
              >
                {s.name}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-5">
          <SectionTitle title="Contract Work" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 pl-3"
              style={{ borderLeft: "2px solid #111827" }}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold" style={{ color: "#111827" }}>
                  {w.title}
                </span>
                <span
                  className="text-[8px] px-2 py-0.5"
                  style={{ background: "#f3f4f6", color: "#374151" }}
                >
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : " – Present"}
                </span>
              </div>
              <div className="font-medium" style={{ color: "#6b7280" }}>
                {w.company}
              </div>
              {w.description && (
                <p className="mt-1" style={{ color: "#4b5563" }}>
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" className="mb-5">
          <SectionTitle title="Education" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-1.5 flex justify-between">
              <div>
                <div className="font-semibold" style={{ color: "#111827" }}>
                  {q.degree}
                </div>
                <div style={{ color: "#6b7280" }}>
                  {q.institution}
                  {q.grade ? ` · ${q.grade}` : ""}
                </div>
              </div>
              <div style={{ color: "#6b7280", fontSize: "9px" }}>{q.year}</div>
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
                className="px-2 py-0.5 rounded text-[9px]"
                style={{ background: "#f3f4f6", color: "#374151" }}
              >
                {l.name}
                {l.level && ` · ${l.level}`}
              </span>
            ))}
          </div>
        </section>
      ) : null,
  };

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
        background: "#fff",
        color: "#111827",
      }}
    >
      {/* Minimal bold header */}
      <header className="p-5 pb-4" style={{ background: "#111827" }}>
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
              style={{ border: "3px solid #fff" }}
            />
          ) : (
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-black flex-shrink-0 text-black"
              style={{ background: "#fff" }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-xl font-black text-white">
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1"
              style={{ color: "#9ca3af", fontSize: "9px" }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>✆ {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>{personalDetails.nationality}</span>
              )}
              {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
              {personalDetails.cnic && (
                <span>CNIC: {personalDetails.cnic}</span>
              )}
              {personalDetails.fatherName && (
                <span>F/N: {personalDetails.fatherName}</span>
              )}
              {personalDetails.religion && (
                <span>{personalDetails.religion}</span>
              )}
            </div>
          </div>
        </div>
      </header>
      <div className="p-5">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </div>
    </div>
  );
}
