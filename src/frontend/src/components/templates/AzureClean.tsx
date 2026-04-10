import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function AzureClean({ data, isPrint = false }: Props) {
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
          <div className="flex items-center gap-2 mb-2">
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
            <h2
              className="text-[9px] font-bold uppercase tracking-widest"
              style={{ color: "#1d4ed8" }}
            >
              Education
            </h2>
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
          </div>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-gray-900">{q.degree}</span>
                <span className="text-gray-400 text-[9px]">{q.year}</span>
              </div>
              <div className="text-gray-500">
                {q.institution}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
            <h2
              className="text-[9px] font-bold uppercase tracking-widest"
              style={{ color: "#1d4ed8" }}
            >
              Experience
            </h2>
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
          </div>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-3">
              <div className="flex justify-between items-start">
                <span className="font-bold text-gray-900">{w.title}</span>
                <span className="text-gray-400 text-[9px]">
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: "#1d4ed8" }}>{w.company}</div>
              {w.description && (
                <p className="mt-1 text-gray-600 leading-relaxed">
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
          <div className="flex items-center gap-2 mb-2">
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
            <h2
              className="text-[9px] font-bold uppercase tracking-widest"
              style={{ color: "#1d4ed8" }}
            >
              Skills
            </h2>
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-0.5 text-[9px] rounded font-medium"
                style={{
                  background: "#eff6ff",
                  color: "#1d4ed8",
                  border: "1px solid #bfdbfe",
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
          <div className="flex items-center gap-2 mb-2">
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
            <h2
              className="text-[9px] font-bold uppercase tracking-widest"
              style={{ color: "#1d4ed8" }}
            >
              Projects
            </h2>
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
          </div>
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
          <div className="flex items-center gap-2 mb-2">
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
            <h2
              className="text-[9px] font-bold uppercase tracking-widest"
              style={{ color: "#1d4ed8" }}
            >
              Languages
            </h2>
            <div className="h-px flex-1" style={{ background: "#bfdbfe" }} />
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} className="text-gray-700">
                {l.name}
                {l.level ? (
                  <span className="text-gray-400"> · {l.level}</span>
                ) : (
                  ""
                )}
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
        className="px-6 py-5 text-center"
        style={{ background: "#1d4ed8" }}
      >
        {profilePictureUrl && (
          <img
            src={profilePictureUrl}
            alt="Profile"
            className="w-14 h-14 rounded-full object-cover mx-auto mb-3 border-2 border-white/30"
          />
        )}
        <h1 className="text-2xl font-bold text-white tracking-wide">
          {personalDetails.name || "Your Name"}
        </h1>
        <div className="flex flex-wrap justify-center gap-3 mt-1 text-blue-100 text-[9px]">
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
      </header>
      <div className="p-6 pt-4">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </div>
    </div>
  );
}
