import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function IndigoModernNew({ data, isPrint = false }: Props) {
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
      {/* Indigo sidebar */}
      <aside
        style={{ width: "35%", background: "#4338CA", minHeight: "100%" }}
        className="flex flex-col"
      >
        {/* Profile at top */}
        <div className="flex flex-col items-center pt-5 pb-3 px-3">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover"
              style={{ border: "3px solid rgba(255,255,255,0.4)" }}
            />
          ) : (
            <div
              style={{
                width: "80px",
                height: "80px",
                background: "rgba(255,255,255,0.15)",
                color: "#c7d2fe",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: "bold",
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            className="text-center font-bold text-white mt-2"
            style={{ fontSize: "13px", lineHeight: 1.3 }}
          >
            {personalDetails.name || "Your Name"}
          </h1>
          {personalDetails.nationality && (
            <div
              style={{ color: "#a5b4fc", fontSize: "7px" }}
              className="uppercase tracking-wider mt-0.5 text-center"
            >
              {personalDetails.nationality}
            </div>
          )}
        </div>

        {/* Horizontal divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.2)",
            margin: "0 12px",
          }}
        />

        {/* Contact with indigo icons */}
        <div
          className="px-3 py-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}
        >
          <div
            style={{ color: "#a5b4fc", fontSize: "7px" }}
            className="uppercase tracking-widest font-bold mb-2"
          >
            Contact
          </div>
          {personalDetails.email && (
            <div
              style={{ color: "#e0e7ff", fontSize: "8px" }}
              className="mb-1.5 flex gap-1.5 items-start"
            >
              <span style={{ color: "#a5b4fc" }}>✉</span>
              <span style={{ wordBreak: "break-all" }}>
                {personalDetails.email}
              </span>
            </div>
          )}
          {personalDetails.phone && (
            <div
              style={{ color: "#e0e7ff", fontSize: "8px" }}
              className="mb-1.5 flex gap-1.5 items-center"
            >
              <span style={{ color: "#a5b4fc" }}>📞</span>
              <span>{personalDetails.phone}</span>
            </div>
          )}
          {personalDetails.cnic && (
            <div
              style={{ color: "#e0e7ff", fontSize: "8px" }}
              className="mb-1.5 flex gap-1.5 items-center"
            >
              <span style={{ color: "#a5b4fc" }}>🪪</span>
              <span>{personalDetails.cnic}</span>
            </div>
          )}
          {personalDetails.dob && (
            <div
              style={{ color: "#e0e7ff", fontSize: "8px" }}
              className="mb-1.5 flex gap-1.5 items-center"
            >
              <span style={{ color: "#a5b4fc" }}>🎂</span>
              <span>{personalDetails.dob}</span>
            </div>
          )}
          {personalDetails.fatherName && (
            <div
              style={{ color: "#e0e7ff", fontSize: "8px" }}
              className="mb-1.5 flex gap-1.5 items-center"
            >
              <span style={{ color: "#a5b4fc" }}>👤</span>
              <span>{personalDetails.fatherName}</span>
            </div>
          )}
          {personalDetails.religion && (
            <div
              style={{ color: "#e0e7ff", fontSize: "8px" }}
              className="mb-1.5 flex gap-1.5 items-center"
            >
              <span style={{ color: "#a5b4fc" }}>☪</span>
              <span>{personalDetails.religion}</span>
            </div>
          )}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div
            className="px-3 py-3"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}
          >
            <div
              style={{ color: "#a5b4fc", fontSize: "7px" }}
              className="uppercase tracking-widest font-bold mb-2"
            >
              Skills
            </div>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1.5">
                <div className="flex justify-between mb-0.5">
                  <span style={{ color: "#e0e7ff", fontSize: "8px" }}>
                    {s.name}
                  </span>
                  <span style={{ color: "#a5b4fc", fontSize: "7px" }}>
                    {s.level}
                  </span>
                </div>
                <div
                  className="rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.2)", height: "4px" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: "#c7d2fe",
                      width: `${levelPct(s.level)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Languages as flag-style chips */}
        {langs.length > 0 && (
          <div className="px-3 py-3">
            <div
              style={{ color: "#a5b4fc", fontSize: "7px" }}
              className="uppercase tracking-widest font-bold mb-2"
            >
              Languages
            </div>
            <div className="flex flex-wrap gap-1">
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-1">
                  <span
                    className="px-1.5 py-0.5 rounded text-[7px]"
                    style={{
                      background: "rgba(255,255,255,0.15)",
                      color: "#e0e7ff",
                      border: "1px solid rgba(255,255,255,0.25)",
                    }}
                  >
                    {l.name}
                    {l.level ? ` · ${l.level}` : ""}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main: white right with indigo timeline */}
      <main style={{ width: "65%", background: "#fff" }} className="p-5">
        <div
          className="mb-4 pb-2"
          style={{ borderBottom: "2px solid #4338CA" }}
        >
          <h2
            className="font-bold"
            style={{ color: "#1e1b4b", fontSize: "20px" }}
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
                      color: "#4338CA",
                      fontSize: "8px",
                      borderBottom: "1px solid #c7d2fe",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Education
                  </h3>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2 pl-2"
                      style={{ borderLeft: "3px solid #4338CA" }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#1e1b4b", fontSize: "9px" }}
                      >
                        {q.degree}
                      </div>
                      <div style={{ color: "#4338CA", fontSize: "8px" }}>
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
                    style={{
                      color: "#4338CA",
                      fontSize: "8px",
                      borderBottom: "1px solid #c7d2fe",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Experience
                  </h3>
                  <div className="relative">
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 pl-3"
                        style={{ borderLeft: "2px solid #c7d2fe" }}
                      >
                        <div
                          className="absolute w-2 h-2 rounded-full"
                          style={{
                            background: "#4338CA",
                            left: "1px",
                            marginTop: "3px",
                          }}
                        />
                        <div className="flex justify-between items-start">
                          <span
                            className="font-bold"
                            style={{ color: "#1e1b4b", fontSize: "9px" }}
                          >
                            {w.title}
                          </span>
                          <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div style={{ color: "#4338CA", fontSize: "8px" }}>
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
                  </div>
                </section>
              );
            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" className="mb-4">
                  <h3
                    style={{
                      color: "#4338CA",
                      fontSize: "8px",
                      borderBottom: "1px solid #c7d2fe",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Projects
                  </h3>
                  {projects.map((p, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2 p-1.5 rounded"
                      style={{
                        background: "#eef2ff",
                        border: "1px solid #c7d2fe",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#1e1b4b", fontSize: "9px" }}
                      >
                        {p.name}
                      </div>
                      {p.technologies && (
                        <div style={{ color: "#4338CA", fontSize: "7px" }}>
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
                          style={{ color: "#4338CA", fontSize: "7px" }}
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
