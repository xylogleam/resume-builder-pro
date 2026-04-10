import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function InkBlack({ data, isPrint = false }: Props) {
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

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" className="mb-4">
          <h2
            className="text-[9px] font-black uppercase tracking-[0.3em] mb-2"
            style={{ color: "#a3e635" }}
          >
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-2 pl-3"
              style={{ borderLeft: "2px solid #a3e635" }}
            >
              <div className="font-bold" style={{ color: "#f1f5f9" }}>
                {q.degree}
              </div>
              <div style={{ color: "#94a3b8" }}>
                {q.institution}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
              <div style={{ color: "#64748b", fontSize: "9px" }}>{q.year}</div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-4">
          <h2
            className="text-[9px] font-black uppercase tracking-[0.3em] mb-2"
            style={{ color: "#a3e635" }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 pb-2"
              style={{ borderBottom: "1px solid #1e293b" }}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold" style={{ color: "#f1f5f9" }}>
                  {w.title}
                </span>
                <span style={{ color: "#64748b", fontSize: "9px" }}>
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: "#a3e635" }}>{w.company}</div>
              {w.description && (
                <p
                  className="mt-1 leading-relaxed"
                  style={{ color: "#94a3b8" }}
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
        <section key="skills" className="mb-4">
          <h2
            className="text-[9px] font-black uppercase tracking-[0.3em] mb-2"
            style={{ color: "#a3e635" }}
          >
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-0.5 text-[9px] font-medium rounded"
                style={{
                  background: "#1e293b",
                  color: "#a3e635",
                  border: "1px solid #334155",
                }}
              >
                {s.name}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-4">
          <h2
            className="text-[9px] font-black uppercase tracking-[0.3em] mb-2"
            style={{ color: "#a3e635" }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-2 p-2 rounded"
              style={{ background: "#0f172a" }}
            >
              <div className="font-semibold" style={{ color: "#f1f5f9" }}>
                {p.name}
                {p.technologies && (
                  <span
                    className="font-normal text-[9px]"
                    style={{ color: "#64748b" }}
                  >
                    {" "}
                    · {p.technologies}
                  </span>
                )}
              </div>
              {p.description && (
                <p style={{ color: "#94a3b8" }}>{p.description}</p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      langs.length > 0 ? (
        <section key="languages" className="mb-4">
          <h2
            className="text-[9px] font-black uppercase tracking-[0.3em] mb-2"
            style={{ color: "#a3e635" }}
          >
            Languages
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-0.5 text-[9px] font-medium rounded"
                style={{
                  background: "#1e293b",
                  color: "#cbd5e1",
                  border: "1px solid #334155",
                }}
              >
                {l.name}
                {l.level ? ` · ${l.level}` : ""}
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
        fontFamily: "system-ui, sans-serif",
        background: "#020617",
        color: "#f1f5f9",
      }}
    >
      <header
        className="p-5 flex items-center gap-4"
        style={{ background: "#0f172a", borderBottom: "2px solid #a3e635" }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            className="w-14 h-14 rounded-full object-cover border-2"
            style={{ borderColor: "#a3e635" }}
          />
        ) : (
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-black"
            style={{ background: "#1e293b", color: "#a3e635" }}
          >
            {(personalDetails.name || "?")[0]?.toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="text-xl font-black" style={{ color: "#f8fafc" }}>
            {personalDetails.name || "Your Name"}
          </h1>
          <div
            className="flex flex-wrap gap-3 mt-1 text-[9px]"
            style={{ color: "#64748b" }}
          >
            {personalDetails.email && <span>{personalDetails.email}</span>}
            {personalDetails.phone && <span>{personalDetails.phone}</span>}
            {personalDetails.nationality && (
              <span>{personalDetails.nationality}</span>
            )}
            {personalDetails.cnic && <span>CNIC: {personalDetails.cnic}</span>}
            {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
            {personalDetails.fatherName && (
              <span>F/N: {personalDetails.fatherName}</span>
            )}
            {personalDetails.religion && (
              <span>Religion: {personalDetails.religion}</span>
            )}
          </div>
        </div>
      </header>
      <div className="p-5 pt-4">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </div>
    </div>
  );
}
