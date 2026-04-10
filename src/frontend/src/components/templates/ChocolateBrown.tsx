import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function ChocolateBrown({ data, isPrint = false }: Props) {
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
      {/* Brown header band */}
      <header style={{ background: "#78350F" }} className="px-6 py-4">
        <div className="flex items-center gap-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-14 h-14 rounded-full object-cover"
              style={{ border: "2px solid #fef3c7" }}
            />
          ) : (
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold"
              style={{ background: "#92400e", color: "#fef3c7" }}
            >
              {(personalDetails.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <div>
            <h1
              style={{ color: "#fef3c7", fontSize: "20px" }}
              className="font-bold"
            >
              {personalDetails.name || "Your Name"}
            </h1>
            {personalDetails.nationality && (
              <div
                style={{ color: "#d97706", fontSize: "8px" }}
                className="uppercase tracking-wider mt-0.5"
              >
                {personalDetails.nationality}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Center contact bar */}
      <div
        style={{ background: "#fef3c7" }}
        className="px-6 py-2 flex flex-wrap justify-center gap-4"
      >
        {personalDetails.email && (
          <span style={{ color: "#78350F", fontSize: "8px" }}>
            ✉ {personalDetails.email}
          </span>
        )}
        {personalDetails.phone && (
          <span style={{ color: "#78350F", fontSize: "8px" }}>
            📞 {personalDetails.phone}
          </span>
        )}
        {personalDetails.cnic && (
          <span style={{ color: "#78350F", fontSize: "8px" }}>
            🪪 {personalDetails.cnic}
          </span>
        )}
        {personalDetails.dob && (
          <span style={{ color: "#78350F", fontSize: "8px" }}>
            🎂 {personalDetails.dob}
          </span>
        )}
        {personalDetails.fatherName && (
          <span style={{ color: "#78350F", fontSize: "8px" }}>
            👤 {personalDetails.fatherName}
          </span>
        )}
        {personalDetails.religion && (
          <span style={{ color: "#78350F", fontSize: "8px" }}>
            ☪ {personalDetails.religion}
          </span>
        )}
      </div>

      {/* Skills row */}
      {skills.length > 0 && (
        <div className="px-6 py-2 flex flex-wrap gap-x-4 gap-y-1">
          {skills.map((s, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} className="flex flex-col items-center">
              <span
                style={{ color: "#78350F", fontSize: "8px" }}
                className="font-medium"
              >
                {s.name}
              </span>
              <div
                className="rounded-full overflow-hidden mt-0.5"
                style={{ background: "#fef3c7", height: "3px", width: "48px" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    background: "#78350F",
                    width: `${levelPct(s.level)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="px-6 py-2" style={{ borderTop: "1px solid #fde68a" }}>
        {sectionOrder
          .filter((s) => !["personalDetails", "skills"].includes(s))
          .map((section) => {
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-4">
                  <h3
                    style={{
                      color: "#78350F",
                      fontSize: "8px",
                      borderBottom: "2px solid #78350F",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Education
                  </h3>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-2 flex gap-2">
                      <div
                        className="mt-1 w-2 h-2 rounded-full flex-shrink-0"
                        style={{ background: "#78350F" }}
                      />
                      <div>
                        <div
                          className="font-bold"
                          style={{ color: "#3b1a07", fontSize: "9px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: "#92400e", fontSize: "8px" }}>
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
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" className="mb-4">
                  <h3
                    style={{
                      color: "#78350F",
                      fontSize: "8px",
                      borderBottom: "2px solid #78350F",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Experience
                  </h3>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-3 flex gap-2">
                      <div
                        className="mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{
                          background: "#78350F",
                          border: "2px solid #fde68a",
                        }}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <span
                            className="font-bold"
                            style={{ color: "#3b1a07", fontSize: "9px" }}
                          >
                            {w.title}
                          </span>
                          <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                            {w.startDate}
                            {w.endDate ? ` – ${w.endDate}` : ""}
                          </span>
                        </div>
                        <div style={{ color: "#92400e", fontSize: "8px" }}>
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
                    </div>
                  ))}
                </section>
              );
            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" className="mb-4">
                  <h3
                    style={{
                      color: "#78350F",
                      fontSize: "8px",
                      borderBottom: "2px solid #78350F",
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
                        background: "#fffbeb",
                        border: "1px solid #fde68a",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#3b1a07", fontSize: "9px" }}
                      >
                        {p.name}
                      </div>
                      {p.technologies && (
                        <div style={{ color: "#92400e", fontSize: "7px" }}>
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
            if (section === "languages" && langs.length > 0)
              return (
                <section key="languages" className="mb-4">
                  <h3
                    style={{
                      color: "#78350F",
                      fontSize: "8px",
                      borderBottom: "2px solid #78350F",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {langs.map((l, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[8px]"
                        style={{
                          background: "#fef3c7",
                          color: "#78350F",
                          border: "1px solid #fde68a",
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
