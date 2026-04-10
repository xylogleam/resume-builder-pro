import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function CoralCreative({ data, isPrint = false }: Props) {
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
        background: "#fff7f3",
      }}
    >
      {/* Coral header */}
      <header
        style={{
          background: "linear-gradient(135deg, #ea580c 0%, #F97316 100%)",
        }}
        className="px-6 py-4"
      >
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover"
              style={{ border: "3px solid rgba(255,255,255,0.4)" }}
            />
          ) : (
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold"
              style={{ background: "rgba(255,255,255,0.2)", color: "#fff" }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="font-bold text-white" style={{ fontSize: "21px" }}>
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1"
              style={{ color: "#ffedd5", fontSize: "8px" }}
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

      {/* Zigzag divider */}
      <div style={{ height: "8px", overflow: "hidden" }}>
        <svg
          viewBox="0 0 800 8"
          preserveAspectRatio="none"
          style={{ width: "100%", height: "100%" }}
          aria-hidden="true"
        >
          <polygon
            points="0,0 20,8 40,0 60,8 80,0 100,8 120,0 140,8 160,0 180,8 200,0 220,8 240,0 260,8 280,0 300,8 320,0 340,8 360,0 380,8 400,0 420,8 440,0 460,8 480,0 500,8 520,0 540,8 560,0 580,8 600,0 620,8 640,0 660,8 680,0 700,8 720,0 740,8 760,0 780,8 800,0 800,8 0,8"
            fill="#F97316"
          />
        </svg>
      </div>

      <div className="px-5 py-3">
        {/* Skills as hexagon-style badges */}
        {skills.length > 0 && (
          <div className="mb-4">
            <h3
              style={{ color: "#ea580c", fontSize: "8px" }}
              className="uppercase tracking-widest font-bold mb-2"
            >
              Skills
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <span
                  key={i}
                  className="px-2 py-1 text-[8px] font-medium"
                  style={{
                    background: "#fff",
                    border: "2px solid #F97316",
                    color: "#ea580c",
                    borderRadius: "6px",
                    clipPath:
                      "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)",
                  }}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {sectionOrder
          .filter((s) => !["personalDetails", "skills"].includes(s))
          .map((section) => {
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" className="mb-4">
                  <h3
                    style={{
                      color: "#ea580c",
                      fontSize: "8px",
                      borderBottom: "2px solid #F97316",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Experience
                  </h3>
                  <div
                    style={{
                      borderBottom: "2px solid #F97316",
                      marginBottom: "8px",
                    }}
                  />
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2 rounded-lg"
                      style={{
                        background: "#fff",
                        border: "1px solid #fed7aa",
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#7c2d12", fontSize: "9px" }}
                        >
                          {w.title}
                        </span>
                        <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : ""}
                        </span>
                      </div>
                      <div style={{ color: "#F97316", fontSize: "8px" }}>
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
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-4">
                  <h3
                    style={{ color: "#ea580c", fontSize: "8px" }}
                    className="uppercase tracking-widest font-bold mb-1"
                  >
                    Education
                  </h3>
                  <div
                    style={{
                      borderBottom: "2px solid #F97316",
                      marginBottom: "8px",
                    }}
                  />
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-2 flex gap-2">
                      <div
                        className="mt-1 w-2 h-2 rounded flex-shrink-0"
                        style={{ background: "#F97316" }}
                      />
                      <div>
                        <div
                          className="font-bold"
                          style={{ color: "#7c2d12", fontSize: "9px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#F97316", fontSize: "8px" }}>
                          {q.institution}
                          {q.grade ? ` · ${q.grade}` : ""}
                        </div>
                        <div style={{ color: "#9ca3af", fontSize: "7px" }}>
                          {q.year}
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              );
            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" className="mb-4">
                  <h3
                    style={{ color: "#ea580c", fontSize: "8px" }}
                    className="uppercase tracking-widest font-bold mb-1"
                  >
                    Projects
                  </h3>
                  <div
                    style={{
                      borderBottom: "2px solid #F97316",
                      marginBottom: "8px",
                    }}
                  />
                  {projects.map((p, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2 p-2 rounded-lg"
                      style={{
                        background: "#fff",
                        border: "2px solid #fed7aa",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#7c2d12", fontSize: "9px" }}
                      >
                        {p.name}
                      </div>
                      {p.technologies && (
                        <div style={{ color: "#ea580c", fontSize: "7px" }}>
                          {p.technologies}
                        </div>
                      )}
                      {p.description && (
                        <p style={{ color: "#374151", fontSize: "8px" }}>
                          {p.description}
                        </p>
                      )}
                      {p.link && (
                        <a
                          href={p.link}
                          style={{ color: "#F97316", fontSize: "7px" }}
                        >
                          {p.link}
                        </a>
                      )}
                    </div>
                  ))}
                </section>
              );
            if (section === "languages" && langs.length > 0)
              return (
                <section key="languages" className="mb-4">
                  <h3
                    style={{ color: "#ea580c", fontSize: "8px" }}
                    className="uppercase tracking-widest font-bold mb-1"
                  >
                    Languages
                  </h3>
                  <div
                    style={{
                      borderBottom: "2px solid #F97316",
                      marginBottom: "8px",
                    }}
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {langs.map((l, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[8px]"
                        style={{
                          background: "#fff",
                          border: "1px solid #fed7aa",
                          color: "#ea580c",
                        }}
                      >
                        {l.name}
                        {l.level ? ` · ${l.level}` : ""}
                      </span>
                    ))}
                  </div>
                </section>
              );
            return null;
          })}
      </div>
    </div>
  );
}
