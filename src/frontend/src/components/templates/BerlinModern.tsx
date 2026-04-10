import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function BerlinModern({ data, isPrint = false }: Props) {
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

  const levelPercent: Record<string, number> = {
    beginner: 25,
    elementary: 40,
    intermediate: 55,
    "upper-intermediate": 70,
    advanced: 85,
    expert: 100,
    native: 100,
  };

  const SectionTitle = ({ title }: { title: string }) => (
    <div className="flex items-center gap-2 mb-3">
      <h2
        className="text-[9px] font-bold uppercase tracking-[0.2em]"
        style={{ color: "#374151" }}
      >
        {title}
      </h2>
      <div className="flex-1 h-px" style={{ background: "#d1d5db" }} />
    </div>
  );

  const sectionMap: Record<string, React.ReactNode> = {
    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" className="mb-5">
          <SectionTitle title="Education" />
          {qualifications.map((q, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-3 flex gap-3">
              <div
                className="w-1 rounded-full flex-shrink-0 mt-1"
                style={{ background: "#374151", minHeight: "40px" }}
              />
              <div>
                <div className="font-semibold" style={{ color: "#111827" }}>
                  {q.degree}
                </div>
                <div style={{ color: "#374151" }}>{q.institution}</div>
                <div
                  className="flex gap-3"
                  style={{ color: "#9ca3af", fontSize: "9px" }}
                >
                  {q.year && <span>{q.year}</span>}
                  {q.grade && <span>Grade: {q.grade}</span>}
                </div>
              </div>
            </div>
          ))}
        </section>
      ) : null,
    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" className="mb-5">
          <SectionTitle title="Experience" />
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-3 flex gap-3">
              <div
                className="w-1 rounded-full flex-shrink-0 mt-1"
                style={{ background: "#374151", minHeight: "40px" }}
              />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className="font-semibold" style={{ color: "#111827" }}>
                    {w.title}
                  </span>
                  <span
                    style={{
                      color: "#9ca3af",
                      fontSize: "9px",
                      whiteSpace: "nowrap",
                      marginLeft: "8px",
                    }}
                  >
                    {w.startDate}
                    {w.endDate ? ` – ${w.endDate}` : ""}
                  </span>
                </div>
                <div style={{ color: "#374151" }}>{w.company}</div>
                {w.description && (
                  <p
                    className="mt-1 leading-relaxed"
                    style={{ color: "#6b7280" }}
                  >
                    {w.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </section>
      ) : null,
    skills:
      skills.length > 0 ? (
        <section key="skills" className="mb-5">
          <SectionTitle title="Skills" />
          <div className="space-y-1.5">
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="flex items-center gap-2">
                <span
                  className="w-24 flex-shrink-0"
                  style={{ color: "#374151" }}
                >
                  {s.name}
                </span>
                <div
                  className="flex-1 h-1.5 rounded-full"
                  style={{ background: "#e5e7eb" }}
                >
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      background: "#374151",
                      width: `${levelPercent[s.level?.toLowerCase()] ?? 60}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null,
    projects:
      projects.length > 0 ? (
        <section key="projects" className="mb-5">
          <SectionTitle title="Projects" />
          {projects.map((p, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="mb-2">
              <div className="font-semibold" style={{ color: "#111827" }}>
                {p.name}
                {p.technologies && (
                  <span
                    className="font-normal"
                    style={{ color: "#9ca3af", fontSize: "9px" }}
                  >
                    {" "}
                    · {p.technologies}
                  </span>
                )}
              </div>
              {p.description && (
                <p style={{ color: "#6b7280" }}>{p.description}</p>
              )}
              {p.link && (
                <a href={p.link} style={{ color: "#374151", fontSize: "9px" }}>
                  {p.link}
                </a>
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
              <span key={i} style={{ color: "#374151" }}>
                {l.name}
                {l.level && (
                  <span style={{ color: "#9ca3af" }}> · {l.level}</span>
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,
  };

  return (
    <div
      className={`${base} w-full h-full flex`}
      style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        background: "#fff",
        color: "#111827",
      }}
    >
      {/* Sidebar */}
      <aside
        className="flex-shrink-0 p-5"
        style={{
          width: "28%",
          background: "#f9fafb",
          borderRight: "1px solid #e5e7eb",
        }}
      >
        {profilePictureUrl ? (
          <img
            src={profilePictureUrl}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover mx-auto mb-4 block"
            style={{ border: "3px solid #374151" }}
          />
        ) : (
          <div
            className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-black text-white"
            style={{ background: "#374151" }}
          >
            {(personalDetails.name || "?")[0]?.toUpperCase()}
          </div>
        )}
        <div className="text-center mb-4">
          <h1
            className="text-base font-bold leading-tight"
            style={{ color: "#111827" }}
          >
            {personalDetails.name || "Your Name"}
          </h1>
        </div>
        <div className="mb-4">
          <div
            className="text-[9px] font-bold uppercase tracking-widest mb-2"
            style={{ color: "#374151" }}
          >
            Contact
          </div>
          <div
            className="space-y-1"
            style={{ color: "#6b7280", fontSize: "9px" }}
          >
            {personalDetails.email && <div>✉ {personalDetails.email}</div>}
            {personalDetails.phone && <div>✆ {personalDetails.phone}</div>}
            {personalDetails.nationality && (
              <div>⊕ {personalDetails.nationality}</div>
            )}
            {personalDetails.dob && <div>◑ {personalDetails.dob}</div>}
            {personalDetails.fatherName && (
              <div>♦ {personalDetails.fatherName}</div>
            )}
            {personalDetails.cnic && <div>ID: {personalDetails.cnic}</div>}
            {personalDetails.religion && (
              <div>♡ {personalDetails.religion}</div>
            )}
          </div>
        </div>
      </aside>
      {/* Main */}
      <main className="flex-1 p-5 overflow-hidden">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((s) => sectionMap[s])}
      </main>
    </div>
  );
}
