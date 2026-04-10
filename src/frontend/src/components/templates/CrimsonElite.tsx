import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function CrimsonElite({ data, isPrint = false }: Props) {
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
      elementary: 30,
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
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        background: "#fff",
      }}
    >
      {/* Full-width header */}
      <header className="px-6 py-5" style={{ background: "#DC2626" }}>
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover"
              style={{ border: "3px solid rgba(255,255,255,0.35)" }}
            />
          ) : (
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold"
              style={{ background: "rgba(255,255,255,0.15)", color: "#fecaca" }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div className="flex-1">
            <h1
              className="text-white font-bold"
              style={{ fontSize: "22px", letterSpacing: "0.5px" }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            <div
              className="flex flex-wrap gap-3 mt-1"
              style={{ color: "#fecaca", fontSize: "8px" }}
            >
              {personalDetails.email && <span>✉ {personalDetails.email}</span>}
              {personalDetails.phone && <span>📞 {personalDetails.phone}</span>}
              {personalDetails.nationality && (
                <span>🌍 {personalDetails.nationality}</span>
              )}
              {personalDetails.cnic && <span>🪪 {personalDetails.cnic}</span>}
              {personalDetails.dob && <span>🎂 {personalDetails.dob}</span>}
              {personalDetails.religion && (
                <span>☪ {personalDetails.religion}</span>
              )}
              {personalDetails.fatherName && (
                <span>👤 {personalDetails.fatherName}</span>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Two-column body */}
      <div className="flex h-full">
        {/* Left sidebar */}
        <aside
          style={{ width: "35%", background: "#1F2937", minHeight: "400px" }}
          className="p-4"
        >
          {skills.length > 0 && (
            <div className="mb-4">
              <h3
                style={{ color: "#DC2626", fontSize: "7px" }}
                className="uppercase tracking-widest font-bold mb-2 pb-1 border-b border-gray-700"
              >
                Skills
              </h3>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: "#e5e7eb", fontSize: "8px" }}>
                      {s.name}
                    </span>
                    <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ background: "#374151", height: "4px" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(to right, #DC2626, #ef4444)",
                        width: `${levelPct(s.level)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {langs.length > 0 && (
            <div className="mb-4">
              <h3
                style={{ color: "#DC2626", fontSize: "7px" }}
                className="uppercase tracking-widest font-bold mb-2 pb-1 border-b border-gray-700"
              >
                Languages
              </h3>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: "#e5e7eb", fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ background: "#374151", height: "4px" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: "#DC2626",
                        width: `${levelPct(l.level)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Right main */}
        <main style={{ width: "65%", background: "#fff" }} className="p-4">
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
                        color: "#DC2626",
                        fontSize: "8px",
                        borderBottom: "2px solid #DC2626",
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
                          style={{ color: "#111827", fontSize: "9px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#DC2626", fontSize: "8px" }}>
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
                        color: "#DC2626",
                        fontSize: "8px",
                        borderBottom: "2px solid #DC2626",
                      }}
                      className="uppercase tracking-widest font-bold mb-2 pb-1"
                    >
                      Experience
                    </h3>
                    {workExperience.map((w, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div key={i} className="mb-3">
                        <div className="flex justify-between items-start">
                          <span
                            className="font-bold"
                            style={{ color: "#111827", fontSize: "9px" }}
                          >
                            {w.title}
                          </span>
                          <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div style={{ color: "#DC2626", fontSize: "8px" }}>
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
                        color: "#DC2626",
                        fontSize: "8px",
                        borderBottom: "2px solid #DC2626",
                      }}
                      className="uppercase tracking-widest font-bold mb-2 pb-1"
                    >
                      Projects
                    </h3>
                    {projects.map((p, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="mb-2 pl-2"
                        style={{ borderLeft: "2px solid #fecaca" }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: "#111827", fontSize: "9px" }}
                        >
                          {p.name}
                        </div>
                        {p.technologies && (
                          <div style={{ color: "#DC2626", fontSize: "7px" }}>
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
