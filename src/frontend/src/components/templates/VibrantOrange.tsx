import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function VibrantOrange({ data, isPrint = false }: Props) {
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
            style={{ color: "#ea580c" }}
          >
            Education
          </h2>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2">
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
            style={{ color: "#ea580c" }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 rounded-lg p-2"
              style={{ background: "#fff7ed" }}
            >
              <div className="flex justify-between">
                <span className="font-bold text-gray-900">{w.title}</span>
                <span className="text-gray-400 text-[9px]">
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div className="font-medium" style={{ color: "#ea580c" }}>
                {w.company}
              </div>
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
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#ea580c" }}
          >
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-0.5 text-[9px] rounded-full border font-medium"
                style={{
                  borderColor: "#ea580c",
                  color: "#ea580c",
                  background: "#fff7ed",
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
            style={{ color: "#ea580c" }}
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
            style={{ color: "#ea580c" }}
          >
            Languages
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span
                key={i}
                className="px-2 py-0.5 text-[9px] rounded-full font-medium"
                style={{ background: "#fff7ed", color: "#c2410c" }}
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
        className="p-6"
        style={{
          background: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)",
        }}
      >
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover border-2 border-white/40"
            />
          ) : (
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black text-orange-600"
              style={{ background: "rgba(255,255,255,0.9)" }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-black text-white">
              {personalDetails.name || "Your Name"}
            </h1>
            <div className="flex flex-wrap gap-3 mt-1 text-orange-100 text-[9px]">
              {personalDetails.email && <span>{personalDetails.email}</span>}
              {personalDetails.phone && <span>{personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>{personalDetails.nationality}</span>
              )}
              {personalDetails.cnic && (
                <span>CNIC: {personalDetails.cnic}</span>
              )}
              {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
            </div>
          </div>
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
