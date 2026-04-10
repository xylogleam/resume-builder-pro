import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function OceanBlueModern({ data, isPrint = false }: Props) {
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

  const levelPct = (level: string) => {
    const map: Record<string, number> = {
      beginner: 20,
      elementary: 35,
      intermediate: 55,
      "upper-intermediate": 70,
      advanced: 85,
      expert: 95,
      native: 100,
    };
    return map[level?.toLowerCase()] ?? 50;
  };

  return (
    <div
      className={`${base} w-full h-full flex`}
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        background: "#fff",
      }}
    >
      {/* Left sidebar: navy */}
      <aside
        style={{
          width: "32%",
          background: "linear-gradient(180deg, #1E3A5F 0%, #1e4976 100%)",
          minHeight: "100%",
        }}
        className="flex flex-col"
      >
        <div className="flex flex-col items-center pt-5 pb-4 px-3">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
              style={{ border: "3px solid #7cb9e8" }}
            />
          ) : (
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold"
              style={{ background: "#2d5986", color: "#bfdbfe" }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            className="text-center font-bold text-white mt-2"
            style={{ fontSize: "12px", lineHeight: 1.3 }}
          >
            {personalDetails.name || "Your Name"}
          </h1>
          {personalDetails.nationality && (
            <div
              style={{ color: "#93c5fd", fontSize: "7px" }}
              className="uppercase tracking-wider mt-0.5"
            >
              {personalDetails.nationality}
            </div>
          )}
        </div>

        {/* Wave divider */}
        <div
          style={{
            height: "6px",
            background: "linear-gradient(90deg, #3b82f6, #1E3A5F)",
            opacity: 0.5,
          }}
        />

        {/* Contact */}
        <div className="px-3 py-3">
          <div
            style={{ color: "#93c5fd", fontSize: "7px" }}
            className="uppercase tracking-widest font-bold mb-2"
          >
            Contact
          </div>
          {personalDetails.email && (
            <div
              style={{ color: "#bfdbfe", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>✉</span>
              <span style={{ wordBreak: "break-all" }}>
                {personalDetails.email}
              </span>
            </div>
          )}
          {personalDetails.phone && (
            <div
              style={{ color: "#bfdbfe", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>📞</span>
              <span>{personalDetails.phone}</span>
            </div>
          )}
          {personalDetails.cnic && (
            <div
              style={{ color: "#bfdbfe", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>🪪</span>
              <span>{personalDetails.cnic}</span>
            </div>
          )}
          {personalDetails.dob && (
            <div
              style={{ color: "#bfdbfe", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>🎂</span>
              <span>{personalDetails.dob}</span>
            </div>
          )}
          {personalDetails.fatherName && (
            <div
              style={{ color: "#bfdbfe", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>👤</span>
              <span>{personalDetails.fatherName}</span>
            </div>
          )}
          {personalDetails.religion && (
            <div
              style={{ color: "#bfdbfe", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>☪</span>
              <span>{personalDetails.religion}</span>
            </div>
          )}
        </div>

        {skills.length > 0 && (
          <div className="px-3 pb-3">
            <div
              style={{ color: "#93c5fd", fontSize: "7px" }}
              className="uppercase tracking-widest font-bold mb-2"
            >
              Skills
            </div>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1.5">
                <div className="flex justify-between mb-0.5">
                  <span style={{ color: "#dbeafe", fontSize: "8px" }}>
                    {s.name}
                  </span>
                </div>
                <div
                  className="rounded-full overflow-hidden"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    height: "3px",
                  }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: "#60a5fa",
                      width: `${levelPct(s.level)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {langs.length > 0 && (
          <div className="px-3 pb-3">
            <div
              style={{ color: "#93c5fd", fontSize: "7px" }}
              className="uppercase tracking-widest font-bold mb-2"
            >
              Languages
            </div>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1 flex justify-between">
                <span style={{ color: "#dbeafe", fontSize: "8px" }}>
                  {l.name}
                </span>
                <span style={{ color: "#93c5fd", fontSize: "7px" }}>
                  {l.level}
                </span>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Main */}
      <main style={{ width: "68%", background: "#fff" }} className="p-5">
        <div
          className="mb-4 pb-2"
          style={{ borderBottom: "2px solid #1E3A5F" }}
        >
          <h2
            className="font-bold"
            style={{ color: "#1E3A5F", fontSize: "18px" }}
          >
            {personalDetails.name || "Your Name"}
          </h2>
        </div>
        {sectionOrder
          .filter(
            (s) => !["personalDetails", "skills", "languages"].includes(s),
          )
          .map((section) => {
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-4">
                  <h3
                    style={{
                      color: "#1E3A5F",
                      fontSize: "8px",
                      borderBottom: "1px solid #bfdbfe",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Education
                  </h3>
                  <div
                    style={{
                      borderBottom: "1px solid #bfdbfe",
                      marginBottom: "8px",
                    }}
                  />
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2 pl-2"
                      style={{ borderLeft: "3px solid #3b82f6" }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#1e3a5f", fontSize: "9px" }}
                      >
                        {q.degree}
                      </div>
                      <div style={{ color: "#2563eb", fontSize: "8px" }}>
                        {q.institution}
                        {q.grade ? ` · ${q.grade}` : ""}
                      </div>
                      <div style={{ color: "#9ca3af", fontSize: "7px" }}>
                        {q.year}
                      </div>
                    </div>
                  ))}
                </section>
              );
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" className="mb-4">
                  <h3
                    style={{ color: "#1E3A5F", fontSize: "8px" }}
                    className="uppercase tracking-widest font-bold mb-1"
                  >
                    Experience
                  </h3>
                  <div
                    style={{
                      borderBottom: "1px solid #bfdbfe",
                      marginBottom: "8px",
                    }}
                  />
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 pl-2"
                      style={{ borderLeft: "3px solid #60a5fa" }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#1e3a5f", fontSize: "9px" }}
                        >
                          {w.title}
                        </span>
                        <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : ""}
                        </span>
                      </div>
                      <div style={{ color: "#2563eb", fontSize: "8px" }}>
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
                    style={{ color: "#1E3A5F", fontSize: "8px" }}
                    className="uppercase tracking-widest font-bold mb-1"
                  >
                    Projects
                  </h3>
                  <div
                    style={{
                      borderBottom: "1px solid #bfdbfe",
                      marginBottom: "8px",
                    }}
                  />
                  {projects.map((p, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-2">
                      <div
                        className="font-bold"
                        style={{ color: "#1e3a5f", fontSize: "9px" }}
                      >
                        {p.name}
                      </div>
                      {p.technologies && (
                        <div style={{ color: "#2563eb", fontSize: "7px" }}>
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
                          style={{ color: "#3b82f6", fontSize: "7px" }}
                        >
                          {p.link}
                        </a>
                      )}
                    </div>
                  ))}
                </section>
              );
            return null;
          })}
      </main>
    </div>
  );
}
