import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function LegalProfessional({ data, isPrint = false }: Props) {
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

  const SectionTitle = ({ title }: { title: string }) => (
    <div className="mb-3">
      <h2
        className="text-[10px] font-bold uppercase tracking-[0.25em]"
        style={{ color: "#9F1239" }}
      >
        {title}
      </h2>
      <div className="flex gap-1 mt-1">
        <div className="flex-1 h-0.5" style={{ background: "#1F2937" }} />
        <div className="w-2 h-0.5" style={{ background: "#9F1239" }} />
      </div>
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" className="mb-5">
          <SectionTitle title="Legal Education" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 pl-3"
              style={{ borderLeft: "2px solid #9F1239" }}
            >
              <div className="flex justify-between items-baseline">
                <span className="font-bold" style={{ color: "#1F2937" }}>
                  {q.degree}
                </span>
                <span style={{ color: "#6b7280", fontSize: "9px" }}>
                  {q.year}
                </span>
              </div>
              <div style={{ color: "#374151" }}>{q.institution}</div>
              {q.grade && (
                <div style={{ color: "#6b7280", fontSize: "9px" }}>
                  Grade: {q.grade}
                </div>
              )}
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-5">
          <SectionTitle title="Professional Experience" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-4">
              <div className="flex justify-between items-start">
                <span
                  className="font-bold text-[11px]"
                  style={{ color: "#1F2937" }}
                >
                  {w.title}
                </span>
                <span
                  className="text-[8px] px-2 py-0.5 font-medium"
                  style={{ background: "#1F2937", color: "#fff" }}
                >
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : " – Present"}
                </span>
              </div>
              <div className="font-medium italic" style={{ color: "#9F1239" }}>
                {w.company}
              </div>
              {w.description && (
                <ul className="mt-1.5 space-y-0.5">
                  {w.description
                    .split(/[.\n]/)
                    .filter((s) => s.trim())
                    .slice(0, 4)
                    .map((line, li) => (
                      <li
                        key={li}
                        className="flex gap-2"
                        style={{ color: "#374151" }}
                      >
                        <span style={{ color: "#9F1239", flexShrink: 0 }}>
                          §
                        </span>
                        {line.trim()}
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="skills" className="mb-5">
          <SectionTitle title="Areas of Practice" />
          <div className="grid grid-cols-2 gap-1">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                className="flex items-center gap-1.5 py-1 px-2"
                style={{ background: i % 2 === 0 ? "#fdf2f8" : "#fff" }}
              >
                <div
                  className="w-1 h-1 rounded-full flex-shrink-0"
                  style={{ background: "#9F1239" }}
                />
                <span style={{ color: "#1F2937" }}>{s.name}</span>
              </div>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-5">
          <SectionTitle title="Notable Cases & Projects" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-2 p-2"
              style={{ background: "#fdf2f8", border: "1px solid #fecdd3" }}
            >
              <div className="font-bold" style={{ color: "#1F2937" }}>
                {p.name}
              </div>
              {p.technologies && (
                <div
                  className="italic"
                  style={{ color: "#9F1239", fontSize: "9px" }}
                >
                  {p.technologies}
                </div>
              )}
              {p.description && (
                <p style={{ color: "#374151" }}>{p.description}</p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      langs.length > 0 ? (
        <section key="languages" className="mb-5">
          <SectionTitle title="Languages" />
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: "#1F2937" }}>
                {l.name}
                {l.level && (
                  <span className="italic" style={{ color: "#6b7280" }}>
                    {" "}
                    · {l.level}
                  </span>
                )}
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
        fontFamily: "'Garamond', 'Times New Roman', serif",
        background: "#fff",
        color: "#1F2937",
      }}
    >
      {/* Formal header */}
      <header className="p-5" style={{ background: "#1F2937" }}>
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-20 h-20 rounded object-cover flex-shrink-0"
              style={{ border: "3px solid #9F1239" }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded flex items-center justify-center text-2xl font-bold flex-shrink-0"
              style={{
                background: "#111827",
                border: "3px solid #9F1239",
                color: "#9F1239",
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-xl font-bold text-white tracking-wide">
              {personalDetails.name || "Your Name"}
            </h1>
            <div className="h-px my-1.5" style={{ background: "#9F1239" }} />
            <div
              className="grid grid-cols-2 gap-x-4"
              style={{ color: "#9ca3af", fontSize: "9px" }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>✆ {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>Nationality: {personalDetails.nationality}</span>
              )}
              {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
              {personalDetails.cnic && (
                <span>CNIC: {personalDetails.cnic}</span>
              )}
              {personalDetails.fatherName && (
                <span>F/N: {personalDetails.fatherName}</span>
              )}
              {personalDetails.religion && (
                <span>Religion: {personalDetails.religion}</span>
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
