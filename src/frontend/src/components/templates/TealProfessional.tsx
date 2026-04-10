import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function TealProfessional({ data, isPrint = false }: Props) {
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
  const base = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        background: "#f0fdfa",
      }}
    >
      {/* Teal top banner */}
      <header
        style={{
          background: "linear-gradient(135deg, #0F766E 0%, #0d9488 100%)",
        }}
        className="px-6 py-4"
      >
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-14 h-14 rounded-full object-cover"
              style={{ border: "2px solid rgba(255,255,255,0.4)" }}
            />
          ) : (
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-2xl"
              style={{ background: "rgba(255,255,255,0.15)", color: "#ccfbf1" }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="text-white font-bold" style={{ fontSize: "20px" }}>
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1"
              style={{ color: "#99f6e4", fontSize: "8px" }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>🌍 {personalDetails.nationality}</span>
              )}
              {personalDetails.cnic && <span>🪪 {personalDetails.cnic}</span>}
              {personalDetails.dob && <span>🎂 {personalDetails.dob}</span>}
              {personalDetails.fatherName && (
                <span>👤 {personalDetails.fatherName}</span>
              )}
              {personalDetails.religion && (
                <span>{personalDetails.religion}</span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Skills chip row */}
      {skills.length > 0 && (
        <div
          className="px-6 py-2 flex flex-wrap gap-1.5"
          style={{ background: "#ccfbf1" }}
        >
          {skills.map((s, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <span
              key={i}
              className="px-2 py-0.5 rounded-full text-[8px] font-medium"
              style={{ background: "#0F766E", color: "#fff" }}
            >
              {s.name}
              {s.level ? ` · ${s.level}` : ""}
            </span>
          ))}
        </div>
      )}

      {/* Two-column body */}
      <div className="flex p-4 gap-4">
        {/* Left: experience */}
        <div style={{ width: "58%" }}>
          {sectionOrder
            .filter((s) => ["workExperience", "projects"].includes(s))
            .map((section) => {
              if (section === "workExperience" && workExperience.length > 0)
                return (
                  <section key="workExperience" className="mb-4">
                    <h3
                      style={{
                        color: "#0F766E",
                        fontSize: "8px",
                        borderBottom: "2px solid #0F766E",
                      }}
                      className="uppercase tracking-widest font-bold mb-2 pb-1"
                    >
                      Experience
                    </h3>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 pl-3"
                        style={{ borderLeft: "3px solid #5eead4" }}
                      >
                        <div className="flex justify-between items-start">
                          <span
                            className="font-bold"
                            style={{ color: "#134e4a", fontSize: "9px" }}
                          >
                            {w.title}
                          </span>
                          <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div style={{ color: "#0F766E", fontSize: "8px" }}>
                          {w.company}
                        </div>
                        {w.description && (
                          <p
                            style={{ color: "#374151", fontSize: "8px" }}
                            className="mt-0.5 leading-relaxed"
                          >
                            {w.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </section>
                );
              if (section === "projects" && projects.length > 0)
                return (
                  <section key="projects" className="mb-4">
                    <h3
                      style={{
                        color: "#0F766E",
                        fontSize: "8px",
                        borderBottom: "2px solid #0F766E",
                      }}
                      className="uppercase tracking-widest font-bold mb-2 pb-1"
                    >
                      Projects
                    </h3>
                    {projects.map((p, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-2 p-2 rounded"
                        style={{
                          background: "#fff",
                          border: "1px solid #99f6e4",
                        }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: "#134e4a", fontSize: "9px" }}
                        >
                          {p.name}
                        </div>
                        {p.technologies && (
                          <div style={{ color: "#0F766E", fontSize: "7px" }}>
                            {p.technologies}
                          </div>
                        )}
                        {p.description && (
                          <p style={{ color: "#374151", fontSize: "8px" }}>
                            {p.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </section>
                );
              return null;
            })}
        </div>

        {/* Right: education + languages */}
        <div style={{ width: "42%" }}>
          {qualifications.length > 0 && (
            <section className="mb-4">
              <h3
                style={{
                  color: "#0F766E",
                  fontSize: "8px",
                  borderBottom: "2px solid #0F766E",
                }}
                className="uppercase tracking-widest font-bold mb-2 pb-1"
              >
                Education
              </h3>
              {qualifications.map((q, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div
                  key={i}
                  className="mb-2 p-2 rounded"
                  style={{ background: "#fff", border: "1px solid #99f6e4" }}
                >
                  <div
                    className="font-bold"
                    style={{ color: "#134e4a", fontSize: "9px" }}
                  >
                    {q.degree}
                  </div>
                  {q.grade && (
                    <div style={{ color: "#0F766E", fontSize: "8px" }}>
                      {q.grade}
                    </div>
                  )}
                  <div style={{ color: "#5eead4", fontSize: "8px" }}>
                    {q.institution}
                    {q.grade ? ` · ${q.grade}` : ""}
                  </div>
                  <div style={{ color: "#9ca3af", fontSize: "7px" }}>
                    {q.year}
                  </div>
                </div>
              ))}
            </section>
          )}
          {langs.length > 0 && (
            <section>
              <h3
                style={{
                  color: "#0F766E",
                  fontSize: "8px",
                  borderBottom: "2px solid #0F766E",
                }}
                className="uppercase tracking-widest font-bold mb-2 pb-1"
              >
                Languages
              </h3>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-1 flex justify-between items-center">
                  <span style={{ color: "#134e4a", fontSize: "8px" }}>
                    {l.name}
                  </span>
                  <span
                    className="px-1.5 py-0.5 rounded text-[7px]"
                    style={{ background: "#0F766E", color: "#fff" }}
                  >
                    {l.level}
                  </span>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
