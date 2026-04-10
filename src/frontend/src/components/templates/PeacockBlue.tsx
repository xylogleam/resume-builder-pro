import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function PeacockBlue({ data, isPrint = false }: Props) {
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
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        background: "#fff",
      }}
    >
      {/* Peacock blue header with diagonal slice */}
      <header
        style={{
          background:
            "linear-gradient(135deg, #0369A1 0%, #0284c7 70%, #0369A1 100%)",
          position: "relative",
        }}
        className="px-6 py-5"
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
              style={{
                width: "64px",
                height: "64px",
                background: "rgba(255,255,255,0.15)",
                color: "#bae6fd",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: "bold",
              }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="font-bold text-white" style={{ fontSize: "22px" }}>
              {personalDetails.name || "Your Name"}
            </h1>
            {personalDetails.nationality && (
              <div
                style={{ color: "#bae6fd", fontSize: "8px" }}
                className="uppercase tracking-widest mt-0.5"
              >
                {personalDetails.nationality}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Horizontal contact bar */}
      <div
        style={{ background: "#075985" }}
        className="px-6 py-1.5 flex flex-wrap gap-4"
      >
        {personalDetails.email && (
          <span style={{ color: "#e0f2fe", fontSize: "8px" }}>
            ✉ {personalDetails.email}
          </span>
        )}
        {personalDetails.phone && (
          <span style={{ color: "#e0f2fe", fontSize: "8px" }}>
            📞 {personalDetails.phone}
          </span>
        )}
        {personalDetails.cnic && (
          <span style={{ color: "#e0f2fe", fontSize: "8px" }}>
            🪪 {personalDetails.cnic}
          </span>
        )}
        {personalDetails.dob && (
          <span style={{ color: "#e0f2fe", fontSize: "8px" }}>
            🎂 {personalDetails.dob}
          </span>
        )}
        {personalDetails.fatherName && (
          <span style={{ color: "#e0f2fe", fontSize: "8px" }}>
            👤 {personalDetails.fatherName}
          </span>
        )}
        {personalDetails.religion && (
          <span style={{ color: "#e0f2fe", fontSize: "8px" }}>
            ☪ {personalDetails.religion}
          </span>
        )}
      </div>

      {/* Two-column body */}
      <div className="flex p-4 gap-4">
        {/* Left: experience */}
        <div style={{ width: "55%" }}>
          {sectionOrder
            .filter((s) => ["workExperience", "projects"].includes(s))
            .map((section) => {
              if (section === "workExperience" && workExperience.length > 0)
                return (
                  <section key="workExperience" className="mb-4">
                    <h3
                      style={{
                        color: "#0369A1",
                        fontSize: "8px",
                        borderBottom: "2px solid #0369A1",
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
                        style={{ borderLeft: "3px solid #7dd3fc" }}
                      >
                        <div className="flex justify-between items-start">
                          <span
                            className="font-bold"
                            style={{ color: "#0c4a6e", fontSize: "9px" }}
                          >
                            {w.title}
                          </span>
                          <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div style={{ color: "#0369A1", fontSize: "8px" }}>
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
                        color: "#0369A1",
                        fontSize: "8px",
                        borderBottom: "2px solid #0369A1",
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
                          background: "#f0f9ff",
                          border: "1px solid #bae6fd",
                        }}
                      >
                        <div
                          className="font-bold"
                          style={{ color: "#0c4a6e", fontSize: "9px" }}
                        >
                          {p.name}
                        </div>
                        {p.technologies && (
                          <div style={{ color: "#0369A1", fontSize: "7px" }}>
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

        {/* Right: education + skills + languages */}
        <div style={{ width: "45%" }}>
          {qualifications.length > 0 && (
            <section className="mb-4">
              <h3
                style={{
                  color: "#0369A1",
                  fontSize: "8px",
                  borderBottom: "2px solid #0369A1",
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
                    style={{ color: "#0c4a6e", fontSize: "9px" }}
                  >
                    {q.degree}
                  </div>
                  <div style={{ color: "#0369A1", fontSize: "8px" }}>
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
          {skills.length > 0 && (
            <section className="mb-4">
              <h3
                style={{
                  color: "#0369A1",
                  fontSize: "8px",
                  borderBottom: "2px solid #0369A1",
                }}
                className="uppercase tracking-widest font-bold mb-2 pb-1"
              >
                Skills
              </h3>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-1.5">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: "#0c4a6e", fontSize: "8px" }}>
                      {s.name}
                    </span>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{ background: "#e0f2fe", height: "4px" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: "#0369A1",
                        width: `${levelPct(s.level)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </section>
          )}
          {langs.length > 0 && (
            <section>
              <h3
                style={{
                  color: "#0369A1",
                  fontSize: "8px",
                  borderBottom: "2px solid #0369A1",
                }}
                className="uppercase tracking-widest font-bold mb-2 pb-1"
              >
                Languages
              </h3>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-1 flex justify-between items-center">
                  <span style={{ color: "#0c4a6e", fontSize: "8px" }}>
                    {l.name}
                  </span>
                  <span
                    className="px-1.5 py-0.5 rounded text-[7px]"
                    style={{ background: "#0369A1", color: "#fff" }}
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
