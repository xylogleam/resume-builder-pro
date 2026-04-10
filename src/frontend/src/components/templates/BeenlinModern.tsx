import type { Language, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

const lvl = (l: string) =>
  ({
    beginner: 1,
    elementary: 1,
    intermediate: 2,
    "upper-intermediate": 3,
    advanced: 4,
    expert: 5,
    native: 5,
  })[l?.toLowerCase()] ?? 2;

export default function BeenlinModern({ data, isPrint = false }: Props) {
  const {
    personalDetails: p,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    sectionOrder,
    profilePictureUrl,
  } = data;
  const langs: Language[] = languages ?? [];
  const fs = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";
  const teal = "#0d9488";
  const darkTeal = "#0f766e";
  const lightTeal = "#f0fdfa";

  return (
    <div
      className={`${fs} w-full h-full flex`}
      style={{
        fontFamily: "'Inter', 'Helvetica', sans-serif",
        background: "#f8fffe",
        color: "#1a2e2e",
      }}
    >
      {/* TEAL SIDEBAR */}
      <aside
        style={{
          width: "31%",
          background: `linear-gradient(180deg, ${darkTeal} 0%, ${teal} 70%, #14b8a6 100%)`,
          minHeight: "100%",
        }}
        className="flex flex-col"
      >
        {/* Profile */}
        <div
          className="flex flex-col items-center pt-7 pb-5 px-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
              style={{
                border: "3px solid rgba(255,255,255,0.6)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                fontSize: "30px",
                fontWeight: 700,
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            className="font-bold text-center mt-3 leading-tight"
            style={{ color: "#fff", fontSize: "13px" }}
          >
            {p.name || "Your Name"}
          </h1>
          {p.nationality && (
            <div
              className="mt-1 text-center uppercase tracking-widest"
              style={{ color: "rgba(255,255,255,0.7)", fontSize: "7px" }}
            >
              {p.nationality}
            </div>
          )}
        </div>

        {/* Contact */}
        <div
          className="px-4 py-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}
        >
          <div
            className="uppercase tracking-widest font-bold mb-3"
            style={{ color: "rgba(255,255,255,0.7)", fontSize: "7px" }}
          >
            Contact
          </div>
          {[
            { icon: "✉", val: p.email },
            { icon: "☎", val: p.phone },
            { icon: "🪪", val: p.cnic },
            { icon: "📅", val: p.dob ? `DOB: ${p.dob}` : "" },
            { icon: "👤", val: p.fatherName ? `F/N: ${p.fatherName}` : "" },
            { icon: "✦", val: p.religion },
            { icon: "🌍", val: p.nationality },
          ]
            .filter((x) => x.val)
            .map((x, i) => (
              <div key={i} className="flex items-start gap-1.5 mb-1.5">
                <span
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    fontSize: "9px",
                    marginTop: "1px",
                    flexShrink: 0,
                  }}
                >
                  {x.icon}
                </span>
                <span
                  style={{
                    color: "rgba(255,255,255,0.9)",
                    fontSize: "8px",
                    wordBreak: "break-all",
                    lineHeight: 1.4,
                  }}
                >
                  {x.val}
                </span>
              </div>
            ))}
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div
            className="px-4 py-4"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}
          >
            <div
              className="uppercase tracking-widest font-bold mb-3"
              style={{ color: "rgba(255,255,255,0.7)", fontSize: "7px" }}
            >
              Skills
            </div>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-2.5">
                <div
                  style={{
                    color: "#fff",
                    fontSize: "8px",
                    marginBottom: "3px",
                  }}
                >
                  {s.name}
                </div>
                <div
                  className="h-1.5 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.2)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: "rgba(255,255,255,0.85)",
                      width: `${lvl(s.level) * 20}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {langs.length > 0 && (
          <div className="px-4 py-4">
            <div
              className="uppercase tracking-widest font-bold mb-3"
              style={{ color: "rgba(255,255,255,0.7)", fontSize: "7px" }}
            >
              Languages
            </div>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-2.5">
                <div className="flex justify-between mb-1">
                  <span style={{ color: "#fff", fontSize: "8px" }}>
                    {l.name}
                  </span>
                  <span
                    style={{ color: "rgba(255,255,255,0.6)", fontSize: "7px" }}
                  >
                    {l.level}
                  </span>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((d) => (
                    <div
                      key={d}
                      className="flex-1 h-1.5 rounded-sm"
                      style={{
                        background:
                          d <= lvl(l.level) ? "#fff" : "rgba(255,255,255,0.2)",
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* RIGHT MAIN */}
      <main style={{ width: "69%", background: "#fff" }} className="p-6">
        <div
          className="mb-5 pb-3"
          style={{ borderBottom: `2px solid ${teal}` }}
        >
          <h2
            className="font-bold"
            style={{ color: darkTeal, fontSize: "22px" }}
          >
            {p.name || "Your Name"}
          </h2>
        </div>

        {sectionOrder
          .filter(
            (s) => !["personalDetails", "skills", "languages"].includes(s),
          )
          .map((section) => {
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-5">
                  <h3
                    className="uppercase tracking-widest font-bold mb-3 pb-1"
                    style={{
                      color: teal,
                      fontSize: "8px",
                      borderBottom: "1px solid #ccfbf1",
                    }}
                  >
                    Education
                  </h3>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-3 flex gap-2.5">
                      <div className="flex-shrink-0 flex flex-col items-center mt-1.5">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: teal }}
                        />
                        {i < qualifications.length - 1 && (
                          <div
                            className="w-px mt-0.5"
                            style={{ flex: 1, background: "#ccfbf1" }}
                          />
                        )}
                      </div>
                      <div className="pb-2">
                        <div
                          className="font-bold"
                          style={{ color: "#134e4a", fontSize: "10px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: teal, fontSize: "9px" }}>
                          {q.institution}
                          {q.grade ? ` · ${q.grade}` : ""}
                        </div>
                        <div style={{ color: "#9ca3af", fontSize: "8px" }}>
                          {q.year}
                        </div>
                      </div>
                    </div>
                  ))}
                </section>
              );
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" className="mb-5">
                  <h3
                    className="uppercase tracking-widest font-bold mb-3 pb-1"
                    style={{
                      color: teal,
                      fontSize: "8px",
                      borderBottom: "1px solid #ccfbf1",
                    }}
                  >
                    Experience
                  </h3>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-4 pl-3"
                      style={{ borderLeft: "2px solid #99f6e4" }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#134e4a", fontSize: "10px" }}
                        >
                          {w.title}
                        </span>
                        <span
                          style={{
                            color: "#9ca3af",
                            fontSize: "8px",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : ""}
                        </span>
                      </div>
                      <div style={{ color: teal, fontSize: "9px" }}>
                        {w.company}
                      </div>
                      {w.description && (
                        <p
                          style={{
                            color: "#374151",
                            fontSize: "8px",
                            lineHeight: 1.5,
                          }}
                          className="mt-1"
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
                <section key="projects" className="mb-5">
                  <h3
                    className="uppercase tracking-widest font-bold mb-3 pb-1"
                    style={{
                      color: teal,
                      fontSize: "8px",
                      borderBottom: "1px solid #ccfbf1",
                    }}
                  >
                    Projects
                  </h3>
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2.5 p-2.5 rounded-lg"
                      style={{
                        background: lightTeal,
                        borderLeft: "3px solid #0d9488",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: darkTeal, fontSize: "9px" }}
                      >
                        {pr.name}
                      </div>
                      {pr.technologies && (
                        <div
                          style={{
                            color: teal,
                            fontSize: "8px",
                            fontStyle: "italic",
                          }}
                        >
                          {pr.technologies}
                        </div>
                      )}
                      {pr.description && (
                        <p
                          style={{
                            color: "#374151",
                            fontSize: "8px",
                            lineHeight: 1.5,
                          }}
                          className="mt-0.5"
                        >
                          {pr.description}
                        </p>
                      )}
                      {pr.link && (
                        <a
                          href={pr.link}
                          style={{ color: teal, fontSize: "7px" }}
                        >
                          {pr.link}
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
