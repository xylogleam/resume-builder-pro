import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function GoldenAcademic({ data, isPrint = false }: Props) {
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
            className="font-bold uppercase text-[9px] tracking-widest mb-2"
            style={{ color: "#92400e" }}
          >
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2">
              <div className="font-semibold text-gray-900">{q.degree}</div>
              <div className="text-gray-600">
                {q.institution}
                {q.grade ? ` — ${q.grade}` : ""}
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
            className="font-bold uppercase text-[9px] tracking-widest mb-2"
            style={{ color: "#92400e" }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 pb-2"
              style={{ borderBottom: "1px dashed #fde68a" }}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold text-gray-900">{w.title}</span>
                <span className="text-gray-400 text-[9px]">
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div style={{ color: "#b45309" }}>{w.company}</div>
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
          <h2
            className="font-bold uppercase text-[9px] tracking-widest mb-2"
            style={{ color: "#92400e" }}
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
                  background: "#fef3c7",
                  color: "#92400e",
                  border: "1px solid #fde68a",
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
            className="font-bold uppercase text-[9px] tracking-widest mb-2"
            style={{ color: "#92400e" }}
          >
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2">
              <div className="font-semibold text-gray-900">
                {p.name}
                {p.technologies && (
                  <span className="font-normal text-gray-500 text-[9px]">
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
            className="font-bold uppercase text-[9px] tracking-widest mb-2"
            style={{ color: "#92400e" }}
          >
            Languages
          </h2>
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
      style={{ fontFamily: "Georgia, serif" }}
    >
      <header
        className="px-6 py-5 text-center"
        style={{
          background: "linear-gradient(180deg, #1c1917 0%, #292524 100%)",
          borderBottom: "4px solid #d97706",
        }}
      >
        {profilePictureUrl && (
          <img
            src={profilePictureUrl}
            alt="Profile"
            className="w-14 h-14 rounded-full object-cover mx-auto mb-3 border-2"
            style={{ borderColor: "#d97706" }}
          />
        )}
        <h1
          className="text-2xl font-bold tracking-widest"
          style={{ color: "#fde68a" }}
        >
          {personalDetails.name || "Your Name"}
        </h1>
        <div className="flex flex-wrap justify-center gap-3 mt-2 text-amber-200 text-[9px]">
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
