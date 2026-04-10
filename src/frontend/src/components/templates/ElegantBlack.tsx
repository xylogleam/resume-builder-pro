import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function ElegantBlack({ data, isPrint = false }: Props) {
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
      className={`${base} w-full h-full`}
      style={{ fontFamily: "'Georgia', serif", background: "#fff" }}
    >
      {/* Matte black header */}
      <header style={{ background: "#0F172A" }} className="px-6 py-4">
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover"
              style={{ border: "2px solid #D97706" }}
            />
          ) : (
            <div
              style={{
                width: "64px",
                height: "64px",
                background: "#1e293b",
                color: "#D97706",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: "bold",
                border: "2px solid #D97706",
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1
              style={{ color: "#fff", fontSize: "22px", letterSpacing: "1px" }}
              className="font-bold"
            >
              {personalDetails.name || "Your Name"}
            </h1>
            {personalDetails.nationality && (
              <div
                style={{ color: "#D97706", fontSize: "8px" }}
                className="uppercase tracking-widest mt-1"
              >
                {personalDetails.nationality}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Gold accent line */}
      <div
        style={{
          height: "2px",
          background: "linear-gradient(90deg, #D97706, #fbbf24, #D97706)",
        }}
      />

      {/* Two columns */}
      <div className="flex h-full">
        {/* Left slate sidebar */}
        <aside
          style={{ width: "38%", background: "#1e293b", minHeight: "400px" }}
          className="p-4"
        >
          <div className="mb-3">
            <div
              style={{ color: "#D97706", fontSize: "7px" }}
              className="uppercase tracking-widest font-bold mb-2"
            >
              Contact
            </div>
            {personalDetails.email && (
              <div
                style={{ color: "#cbd5e1", fontSize: "8px" }}
                className="mb-1 flex gap-1"
              >
                <span style={{ color: "#D97706" }}>✉</span>
                <span style={{ wordBreak: "break-all" }}>
                  {personalDetails.email}
                </span>
              </div>
            )}
            {personalDetails.phone && (
              <div
                style={{ color: "#cbd5e1", fontSize: "8px" }}
                className="mb-1 flex gap-1"
              >
                <span style={{ color: "#D97706" }}>📞</span>
                <span>{personalDetails.phone}</span>
              </div>
            )}
            {personalDetails.cnic && (
              <div
                style={{ color: "#cbd5e1", fontSize: "8px" }}
                className="mb-1 flex gap-1"
              >
                <span style={{ color: "#D97706" }}>🪪</span>
                <span>{personalDetails.cnic}</span>
              </div>
            )}
            {personalDetails.dob && (
              <div
                style={{ color: "#cbd5e1", fontSize: "8px" }}
                className="mb-1 flex gap-1"
              >
                <span style={{ color: "#D97706" }}>🎂</span>
                <span>{personalDetails.dob}</span>
              </div>
            )}
            {personalDetails.fatherName && (
              <div
                style={{ color: "#cbd5e1", fontSize: "8px" }}
                className="mb-1 flex gap-1"
              >
                <span style={{ color: "#D97706" }}>👤</span>
                <span>{personalDetails.fatherName}</span>
              </div>
            )}
            {personalDetails.religion && (
              <div
                style={{ color: "#cbd5e1", fontSize: "8px" }}
                className="mb-1 flex gap-1"
              >
                <span style={{ color: "#D97706" }}>☪</span>
                <span>{personalDetails.religion}</span>
              </div>
            )}
          </div>

          {skills.length > 0 && (
            <div className="mb-3">
              <div
                style={{ color: "#D97706", fontSize: "7px" }}
                className="uppercase tracking-widest font-bold mb-2"
              >
                Skills
              </div>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-1.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: "#e2e8f0", fontSize: "8px" }}>
                      {s.name}
                    </span>
                    <span style={{ color: "#64748b", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ background: "#334155", height: "3px" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(to right, #D97706, #fbbf24)",
                        width: `${levelPct(s.level)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {langs.length > 0 && (
            <div>
              <div
                style={{ color: "#D97706", fontSize: "7px" }}
                className="uppercase tracking-widest font-bold mb-2"
              >
                Languages
              </div>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-1.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: "#e2e8f0", fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: "#64748b", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ background: "#334155", height: "3px" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: "#D97706",
                        width: `${levelPct(l.level)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* White main */}
        <main style={{ width: "62%", background: "#fff" }} className="p-4">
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
                        color: "#0F172A",
                        fontSize: "8px",
                        borderBottom: "1px solid #D97706",
                      }}
                      className="uppercase tracking-widest font-bold mb-2 pb-1"
                    >
                      Education
                    </h3>
                    {qualifications.map((q, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-2">
                        <div
                          className="font-bold"
                          style={{ color: "#0F172A", fontSize: "9px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#D97706", fontSize: "8px" }}>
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
                        color: "#0F172A",
                        fontSize: "8px",
                        borderBottom: "1px solid #D97706",
                      }}
                      className="uppercase tracking-widest font-bold mb-2 pb-1"
                    >
                      Experience
                    </h3>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-3 pl-2"
                        style={{ borderLeft: "2px solid #D97706" }}
                      >
                        <div className="flex justify-between items-start">
                          <span
                            className="font-bold"
                            style={{ color: "#0F172A", fontSize: "9px" }}
                          >
                            {w.title}
                          </span>
                          <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div style={{ color: "#D97706", fontSize: "8px" }}>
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
                        color: "#0F172A",
                        fontSize: "8px",
                        borderBottom: "1px solid #D97706",
                      }}
                      className="uppercase tracking-widest font-bold mb-2 pb-1"
                    >
                      Projects
                    </h3>
                    {projects.map((p, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-2">
                        <div
                          className="font-bold"
                          style={{ color: "#0F172A", fontSize: "9px" }}
                        >
                          {p.name}
                        </div>
                        {p.technologies && (
                          <div style={{ color: "#D97706", fontSize: "7px" }}>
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
        </main>
      </div>
    </div>
  );
}
