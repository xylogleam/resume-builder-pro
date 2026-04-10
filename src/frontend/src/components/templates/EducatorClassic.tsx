import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function EducatorClassic({ data, isPrint = false }: Props) {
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
      <div className="flex items-center gap-2">
        <span style={{ color: "#92400E", fontSize: "12px" }}>📚</span>
        <h2
          className="text-[10px] font-bold uppercase tracking-widest"
          style={{ color: "#92400E" }}
        >
          {title}
        </h2>
      </div>
      <div
        className="h-0.5 mt-1"
        style={{
          background: "linear-gradient(90deg, #92400E, #d97706, transparent)",
        }}
      />
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" className="mb-5">
          <SectionTitle title="Academic Qualifications" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-3 relative pl-5">
              <div
                className="absolute left-0 top-1.5 w-3 h-3 rounded-full border-2"
                style={{ borderColor: "#92400E", background: "#fef3c7" }}
              />
              <div className="font-bold" style={{ color: "#78350f" }}>
                {q.degree}
              </div>
              <div style={{ color: "#92400E" }}>{q.institution}</div>
              <div
                className="flex gap-3"
                style={{ color: "#b45309", fontSize: "9px" }}
              >
                {q.year && <span>{q.year}</span>}
                {q.grade && <span>Grade: {q.grade}</span>}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-5">
          <SectionTitle title="Teaching Experience" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 p-3 rounded"
              style={{ background: "#fffbeb", border: "1px solid #fde68a" }}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold" style={{ color: "#78350f" }}>
                  {w.title}
                </span>
                <span style={{ color: "#b45309", fontSize: "9px" }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div className="font-medium italic" style={{ color: "#92400E" }}>
                {w.company}
              </div>
              {w.description && (
                <p
                  className="mt-1 leading-relaxed"
                  style={{ color: "#57534e" }}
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
          <SectionTitle title="Subject Areas & Skills" />
          <div className="flex flex-wrap gap-2">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-3 py-1 rounded text-[9px] font-medium"
                style={{
                  background: "#fef3c7",
                  border: "1px solid #fcd34d",
                  color: "#78350f",
                }}
              >
                {s.name}
                {s.level && (
                  <span style={{ color: "#b45309" }}> ({s.level})</span>
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-5">
          <SectionTitle title="Research & Publications" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2 flex gap-2">
              <span style={{ color: "#92400E", fontSize: "10px" }}>■</span>
              <div>
                <div className="font-semibold" style={{ color: "#78350f" }}>
                  {p.name}
                </div>
                {p.technologies && (
                  <div
                    className="italic"
                    style={{ color: "#92400E", fontSize: "9px" }}
                  >
                    {p.technologies}
                  </div>
                )}
                {p.description && (
                  <p style={{ color: "#57534e" }}>{p.description}</p>
                )}
                {p.link && (
                  <a
                    href={p.link}
                    style={{ color: "#92400E", fontSize: "9px" }}
                  >
                    {p.link}
                  </a>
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
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: "#78350f" }}>
                {l.name}
                {l.level && (
                  <span style={{ color: "#92400E", fontStyle: "italic" }}>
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
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#fffdf5",
        color: "#1c1917",
      }}
    >
      <header
        className="p-5"
        style={{
          background: "linear-gradient(135deg, #78350f, #92400E, #b45309)",
        }}
      >
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover flex-shrink-0"
              style={{ border: "3px solid #fcd34d" }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold flex-shrink-0"
              style={{
                background: "rgba(255,255,255,0.15)",
                border: "3px solid #fcd34d",
                color: "#fcd34d",
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold text-white">
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1"
              style={{ color: "#fde68a", fontSize: "9px" }}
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
