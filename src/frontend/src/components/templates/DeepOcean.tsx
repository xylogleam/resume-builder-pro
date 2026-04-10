import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function DeepOcean({ data, isPrint = false }: Props) {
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

  const levelPct: Record<string, number> = {
    beginner: 25,
    elementary: 35,
    intermediate: 50,
    "upper intermediate": 65,
    advanced: 75,
    fluent: 88,
    native: 100,
    expert: 100,
  };

  const sidebarSections: Record<string, React.ReactNode> = {
    skills:
      skills.length > 0 ? (
        <div key="skills" className="mb-4">
          <h3
            className="font-bold uppercase text-[8px] tracking-widest mb-2"
            style={{ color: "#67e8f9" }}
          >
            Skills
          </h3>
          {skills.map((s, i) => {
            const pct = levelPct[s.level?.toLowerCase() ?? ""] ?? 60;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1.5">
                <span className="text-white/90 text-[9px]">{s.name}</span>
                <div
                  className="mt-0.5 h-1 rounded-full w-full"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                >
                  <div
                    className="h-1 rounded-full"
                    style={{ width: `${pct}%`, background: "#22d3ee" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : null,
    languages:
      langs.length > 0 ? (
        <div key="languages" className="mb-4">
          <h3
            className="font-bold uppercase text-[8px] tracking-widest mb-2"
            style={{ color: "#67e8f9" }}
          >
            Languages
          </h3>
          {langs.map((l, i) => {
            const pct = levelPct[l.level?.toLowerCase() ?? ""] ?? 60;
            return (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1.5">
                <div className="flex justify-between">
                  <span className="text-white/90 text-[9px]">{l.name}</span>
                  <span className="text-white/50 text-[8px]">{l.level}</span>
                </div>
                <div
                  className="mt-0.5 h-1 rounded-full w-full"
                  style={{ background: "rgba(255,255,255,0.15)" }}
                >
                  <div
                    className="h-1 rounded-full"
                    style={{ width: `${pct}%`, background: "#06b6d4" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : null,
    qualifications:
      qualifications.length > 0 ? (
        <div key="qualifications" className="mb-4">
          <h3
            className="font-bold uppercase text-[8px] tracking-widest mb-2"
            style={{ color: "#67e8f9" }}
          >
            Education
          </h3>
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2 text-[9px]">
              <div className="font-semibold text-white/90">{q.degree}</div>
              <div className="text-white/60">{q.institution}</div>
              <div className="text-white/40">
                {q.year}
                {q.grade ? ` · ${q.grade}` : ""}
              </div>
            </div>
          ))}
        </div>
      ) : null,
  };

  const mainSections: Record<string, React.ReactNode> = {
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-4">
          <h2
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#0891b2" }}
          >
            Experience
          </h2>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div
              key={i}
              className="mb-3 pl-3"
              style={{ borderLeft: "2px solid #cffafe" }}
            >
              <div className="flex justify-between">
                <span className="font-bold text-gray-900">{w.title}</span>
                <span className="text-gray-400 text-[9px]">
                  {w.startDate}
                  {w.endDate ? ` – ${w.endDate}` : ""}
                </span>
              </div>
              <div className="font-medium" style={{ color: "#0891b2" }}>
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
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-4">
          <h2
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#0891b2" }}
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
  };

  const sidebarOrder = sectionOrder.filter((s) =>
    ["skills", "qualifications", "languages"].includes(s),
  );
  const mainOrder = sectionOrder.filter((s) =>
    ["workExperience", "projects"].includes(s),
  );

  return (
    <div
      className={`text-gray-900 ${base} w-full h-full flex`}
      style={{ fontFamily: "system-ui, sans-serif", background: "#fff" }}
    >
      <aside
        className="w-[36%] flex flex-col p-4"
        style={{
          background: "linear-gradient(180deg, #0c4a6e 0%, #075985 100%)",
        }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            className="w-14 h-14 rounded-full object-cover mx-auto mb-3 border-2"
            style={{ borderColor: "#22d3ee" }}
          />
        ) : (
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-2xl font-black text-cyan-600 mx-auto mb-3"
            style={{ background: "rgba(255,255,255,0.1)", color: "#22d3ee" }}
          >
            {(personalDetails.name || "?")[0]?.toUpperCase()}
          </div>
        )}
        <div className="flex flex-col gap-0.5 text-cyan-100/70 text-[8px] mb-4 text-center">
          {personalDetails.email && <span>{personalDetails.email}</span>}
          {personalDetails.phone && <span>{personalDetails.phone}</span>}
          {personalDetails.nationality && (
            <span>{personalDetails.nationality}</span>
          )}
          {personalDetails.cnic && <span>CNIC: {personalDetails.cnic}</span>}
          {personalDetails.dob && <span>DOB: {personalDetails.dob}</span>}
        </div>
        {sidebarOrder.map((s) => sidebarSections[s])}
      </aside>
      <main className="flex-1 p-5">
        <header
          className="mb-4 pb-3"
          style={{ borderBottom: "2px solid #0891b2" }}
        >
          <h1 className="text-xl font-bold" style={{ color: "#0c4a6e" }}>
            {personalDetails.name || "Your Name"}
          </h1>
          {(personalDetails.fatherName || personalDetails.religion) && (
            <div className="text-gray-500 text-[9px] mt-0.5">
              {personalDetails.fatherName && (
                <span>F/N: {personalDetails.fatherName} </span>
              )}
              {personalDetails.religion && (
                <span>Religion: {personalDetails.religion}</span>
              )}
            </div>
          )}
        </header>
        {mainOrder.map((s) => mainSections[s])}
      </main>
    </div>
  );
}
