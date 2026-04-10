import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function MintFresh({ data, isPrint = false }: Props) {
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
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#047857" }}
          >
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-2 pl-3"
              style={{ borderLeft: "2px solid #6ee7b7" }}
            >
              <div className="font-semibold text-gray-900">{q.degree}</div>
              <div className="text-gray-500">
                {q.institution}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
              <div className="text-gray-400 text-[9px]">{q.year}</div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-4">
          <h2
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#047857" }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 pl-3 rounded-r-lg"
              style={{ borderLeft: "3px solid #10b981", background: "#f0fdf4" }}
            >
              <div className="flex justify-between items-start pt-1">
                <span className="font-bold text-gray-900">{w.title}</span>
                <span className="text-gray-400 text-[9px] pr-2">
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: "#047857" }}>{w.company}</div>
              {w.description && (
                <p className="mt-1 text-gray-600 leading-relaxed pb-1">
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
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#047857" }}
          >
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-0.5 text-[9px] rounded-full font-medium"
                style={{
                  background: "#d1fae5",
                  color: "#065f46",
                  border: "1px solid #6ee7b7",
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
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#047857" }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2">
              <div className="font-semibold text-gray-900">
                {p.name}
                {p.technologies && (
                  <span className="font-normal text-gray-400 text-[9px]">
                    {" "}
                    · {p.technologies}
                  </span>
                )}
              </div>
              {p.description && (
                <p className="text-gray-600">{p.description}</p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      langs.length > 0 ? (
        <section key="languages" className="mb-4">
          <h2
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#047857" }}
          >
            Languages
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-0.5 text-[9px] rounded-full font-medium"
                style={{
                  background: "#d1fae5",
                  color: "#065f46",
                  border: "1px solid #6ee7b7",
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
      className={`bg-white text-gray-900 ${base} w-full h-full`}
      style={{ fontFamily: "system-ui, sans-serif" }}
    >
      <header
        className="p-5 flex items-center gap-4"
        style={{
          background:
            "linear-gradient(135deg, #064e3b 0%, #047857 60%, #10b981 100%)",
        }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            className="w-16 h-16 rounded-full object-cover border-2 border-white/30"
          />
        ) : (
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold"
            style={{ background: "rgba(255,255,255,0.15)", color: "#a7f3d0" }}
          >
            {(personalDetails.name || "?")[0]?.toUpperCase()}
          </div>
        )}
        <div>
          <h1 className="text-2xl font-bold text-white">
            {personalDetails.name || "Your Name"}
          </h1>
          <div className="flex flex-wrap gap-3 mt-1 text-emerald-100 text-[9px]">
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
