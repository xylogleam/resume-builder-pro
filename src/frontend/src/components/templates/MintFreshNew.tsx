import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function MintFreshNew({ data, isPrint = false }: Props) {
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
      {/* Mint green sidebar */}
      <aside
        style={{
          width: "28%",
          background: "linear-gradient(180deg, #059669 0%, #10B981 100%)",
          minHeight: "100%",
        }}
        className="flex flex-col"
      >
        {/* Geometric top accent */}
        <div
          style={{
            background: "#065f46",
            height: "8px",
            clipPath: "polygon(0 0, 100% 0, 100% 60%, 0 100%)",
          }}
        />

        {/* Profile */}
        <div className="flex flex-col items-center pt-4 pb-3 px-3">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-18 h-18 rounded-full object-cover"
              style={{
                width: "72px",
                height: "72px",
                border: "3px solid rgba(255,255,255,0.4)",
              }}
            />
          ) : (
            <div
              style={{
                width: "72px",
                height: "72px",
                background: "rgba(255,255,255,0.2)",
                color: "#d1fae5",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: "bold",
              }}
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
              style={{ color: "#a7f3d0", fontSize: "7px" }}
              className="uppercase tracking-wider mt-0.5 text-center"
            >
              {personalDetails.nationality}
            </div>
          )}
        </div>

        {/* Contact */}
        <div
          className="px-3 pb-3"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}
        >
          <div
            style={{ color: "#a7f3d0", fontSize: "7px" }}
            className="uppercase tracking-widest font-bold mb-1.5"
          >
            Contact
          </div>
          {personalDetails.email && (
            <div
              style={{ color: "#ecfdf5", fontSize: "8px" }}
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
              style={{ color: "#ecfdf5", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>📞</span>
              <span>{personalDetails.phone}</span>
            </div>
          )}
          {personalDetails.cnic && (
            <div
              style={{ color: "#ecfdf5", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>🪪</span>
              <span>{personalDetails.cnic}</span>
            </div>
          )}
          {personalDetails.dob && (
            <div
              style={{ color: "#ecfdf5", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>🎂</span>
              <span>{personalDetails.dob}</span>
            </div>
          )}
          {personalDetails.fatherName && (
            <div
              style={{ color: "#ecfdf5", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>👤</span>
              <span>{personalDetails.fatherName}</span>
            </div>
          )}
          {personalDetails.religion && (
            <div
              style={{ color: "#ecfdf5", fontSize: "8px" }}
              className="mb-1 flex gap-1"
            >
              <span>☪</span>
              <span>{personalDetails.religion}</span>
            </div>
          )}
        </div>

        {/* Skills with mint bars */}
        {skills.length > 0 && (
          <div
            className="px-3 py-3"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}
          >
            <div
              style={{ color: "#a7f3d0", fontSize: "7px" }}
              className="uppercase tracking-widest font-bold mb-1.5"
            >
              Skills
            </div>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1.5">
                <div className="flex justify-between mb-0.5">
                  <span style={{ color: "#ecfdf5", fontSize: "8px" }}>
                    {s.name}
                  </span>
                  <span style={{ color: "#6ee7b7", fontSize: "7px" }}>
                    {levelPct(s.level)}%
                  </span>
                </div>
                <div
                  className="rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.2)", height: "4px" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: "#d1fae5",
                      width: `${levelPct(s.level)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {langs.length > 0 && (
          <div className="px-3 py-3">
            <div
              style={{ color: "#a7f3d0", fontSize: "7px" }}
              className="uppercase tracking-widest font-bold mb-1.5"
            >
              Languages
            </div>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-1 flex justify-between">
                <span style={{ color: "#ecfdf5", fontSize: "8px" }}>
                  {l.name}
                </span>
                <span style={{ color: "#6ee7b7", fontSize: "7px" }}>
                  {l.level}
                </span>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Main */}
      <main style={{ width: "72%", background: "#fff" }} className="p-5">
        <div
          className="mb-4 pb-2"
          style={{ borderBottom: "2px solid #10B981" }}
        >
          <h2
            className="font-bold"
            style={{ color: "#065f46", fontSize: "20px" }}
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
                      color: "#059669",
                      fontSize: "8px",
                      borderBottom: "1px solid #a7f3d0",
                    }}
                    className="uppercase tracking-widest font-bold mb-2 pb-1"
                  >
                    Education
                  </h3>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2 p-1.5 rounded"
                      style={{
                        background: "#f0fdf4",
                        border: "1px solid #d1fae5",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#064e3b", fontSize: "9px" }}
                      >
                        {q.degree}
                      </div>
                      <div style={{ color: "#059669", fontSize: "8px" }}>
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
                      color: "#059669",
                      fontSize: "8px",
                      borderBottom: "1px solid #a7f3d0",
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
                      style={{ borderLeft: "3px solid #10B981" }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#064e3b", fontSize: "9px" }}
                        >
                          {w.title}
                        </span>
                        <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : ""}
                        </span>
                      </div>
                      <div style={{ color: "#059669", fontSize: "8px" }}>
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
                      color: "#059669",
                      fontSize: "8px",
                      borderBottom: "1px solid #a7f3d0",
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
                        style={{ color: "#064e3b", fontSize: "9px" }}
                      >
                        {p.name}
                      </div>
                      {p.technologies && (
                        <div style={{ color: "#059669", fontSize: "7px" }}>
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
                          style={{ color: "#10B981", fontSize: "7px" }}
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
