import type { Language, Reference, ResumeData } from "../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function TemplateMinimal({ data, isPrint = false }: Props) {
  const {
    personalDetails,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    references,
    sectionOrder,
    profilePictureUrl,
    aboutMe,
  } = data;
  const langs: Language[] = languages ?? [];
  const refs: Reference[] = references ?? [];
  const base = isPrint ? "text-[11px]" : "text-[10px] sm:text-[11px]";

  const sectionMap: Record<string, React.ReactNode> = {
    aboutMe: aboutMe?.trim() ? (
      <section key="aboutMe" className="mb-5">
        <h2 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
          About Me
        </h2>
        <p className="text-gray-600 leading-relaxed">{aboutMe}</p>
      </section>
    ) : null,
    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" className="mb-5">
          <h2 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2.5">
              <div className="flex justify-between items-baseline">
                <span className="font-medium text-gray-900">{q.degree}</span>
                <span className="text-gray-400 text-[9px]">{q.year}</span>
              </div>
              <div className="text-gray-500">
                {q.institution}
                {q.grade ? ` — ${q.grade}` : ""}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-5">
          <h2 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-3">
              <div className="flex justify-between items-baseline flex-wrap gap-1">
                <span className="font-medium text-gray-900">{w.title}</span>
                <span className="text-gray-400 text-[9px]">
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div className="text-gray-500">{w.company}</div>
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
        <section key="skills" className="mb-5">
          <h2 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
            Skills
          </h2>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} className="text-gray-700">
                {s.name}
                {s.level ? (
                  <span className="text-gray-400"> / {s.level}</span>
                ) : (
                  ""
                )}
                {i < skills.length - 1 ? (
                  <span className="ml-3 text-gray-200">·</span>
                ) : (
                  ""
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-5">
          <h2 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
            Projects
          </h2>
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2.5">
              <div className="flex items-baseline gap-2">
                <span className="font-medium text-gray-900">{p.name}</span>
                {p.technologies && (
                  <span className="text-gray-400 text-[9px]">
                    {p.technologies}
                  </span>
                )}
              </div>
              {p.description && (
                <p className="text-gray-600 leading-relaxed">{p.description}</p>
              )}
            </div>
          ))}
        </section>
      ) : null,
    languages:
      langs.length > 0 ? (
        <section key="languages" className="mb-5">
          <h2 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
            Languages
          </h2>
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} className="text-gray-700">
                {l.name}
                {l.level ? (
                  <span className="text-gray-400"> / {l.level}</span>
                ) : (
                  ""
                )}
                {i < langs.length - 1 ? (
                  <span className="ml-3 text-gray-200">·</span>
                ) : (
                  ""
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,
    references:
      refs.length > 0 ? (
        <section key="references" className="mb-5">
          <h2 className="text-[9px] uppercase tracking-[0.2em] font-semibold text-gray-400 mb-2">
            References
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {refs.map((r, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1">
                <div className="font-medium text-gray-900">{r.name}</div>
                {r.position && (
                  <div className="text-gray-500">{r.position}</div>
                )}
                {r.company && (
                  <div className="text-gray-400 text-[9px]">{r.company}</div>
                )}
                {r.phone && (
                  <div className="text-gray-400 text-[9px]">{r.phone}</div>
                )}
                {r.email && (
                  <div className="text-gray-400 text-[9px]">{r.email}</div>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null,
  };

  return (
    <div
      className={`bg-white text-gray-900 ${base} w-full h-full px-6 sm:px-10 py-7`}
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
    >
      {/* Header */}
      <header className="mb-7">
        <div className="flex items-start gap-4">
          {profilePictureUrl && (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-12 h-12 rounded object-cover"
            />
          )}
          <div>
            <h1 className="text-xl sm:text-2xl font-light tracking-tight text-gray-900">
              {personalDetails.name || "Your Name"}
            </h1>
            <div className="mt-1 flex flex-wrap gap-x-3 text-gray-400 text-[9px] sm:text-[10px]">
              {personalDetails.email && <span>{personalDetails.email}</span>}
              {personalDetails.phone && <span>{personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>{personalDetails.nationality}</span>
              )}
              {personalDetails.cnic && (
                <span>CNIC: {personalDetails.cnic}</span>
              )}
              {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
              {personalDetails.fatherName && (
                <span>F/N: {personalDetails.fatherName}</span>
              )}
              {personalDetails.religion && (
                <span>Religion: {personalDetails.religion}</span>
              )}
            </div>
          </div>
        </div>
        <div className="mt-4 h-px bg-gray-200" />
      </header>

      {sectionOrder
        .filter((s) => s !== "personalDetails")
        .map((section) => {
          const content = sectionMap[section];
          if (!content) return null;
          return (
            <div key={section}>
              {content}
              <div className="h-px bg-gray-100 mb-4" />
            </div>
          );
        })}
    </div>
  );
}
