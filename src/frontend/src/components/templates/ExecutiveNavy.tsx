import type { Language, Reference, ResumeData } from "../../types/resume";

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

export default function ExecutiveNavy({ data, isPrint = false }: Props) {
  const {
    personalDetails: p,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    sectionOrder,
    profilePictureUrl,
    aboutMe,
  } = data;
  const langs: Language[] = languages ?? [];
  const refs: Reference[] = data.references ?? [];
  const fs = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";
  const navy = "#0a1628";
  const midNav = "#1e3a6e";
  const gold = "#c9a84c";
  const lightGold = "#f0d98a";

  return (
    <div
      className={`${fs} w-full h-full flex`}
      style={{
        fontFamily: "'Georgia', serif",
        background: "#f8f9fc",
        color: navy,
      }}
    >
      {/* DARK SIDEBAR */}
      <aside
        style={{
          width: "33%",
          background: `linear-gradient(180deg, ${navy} 0%, ${midNav} 100%)`,
          minHeight: "100%",
        }}
        className="flex flex-col"
      >
        {/* Photo */}
        <div
          className="flex flex-col items-center pt-7 pb-5 px-4"
          style={{ borderBottom: `1px solid ${gold}30` }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
              style={{
                border: "3px solid #c9a84c",
                boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: midNav,
                border: `3px solid ${gold}`,
                color: gold,
                fontSize: "28px",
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
              style={{ color: gold, fontSize: "7px" }}
            >
              {p.nationality}
            </div>
          )}
        </div>

        {/* Contact Info */}
        <div
          className="px-4 py-4"
          style={{ borderBottom: `1px solid ${gold}20` }}
        >
          <div
            className="uppercase tracking-widest font-bold mb-3"
            style={{ color: gold, fontSize: "7px" }}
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
              <div key={i} className="flex items-start gap-2 mb-1.5">
                <span
                  style={{
                    color: gold,
                    fontSize: "9px",
                    marginTop: "1px",
                    flexShrink: 0,
                  }}
                >
                  {x.icon}
                </span>
                <span
                  style={{
                    color: "#cbd5e1",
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

        {/* Skills with bars */}
        {skills.length > 0 && (
          <div
            className="px-4 py-4"
            style={{ borderBottom: `1px solid ${gold}20` }}
          >
            <div
              className="uppercase tracking-widest font-bold mb-3"
              style={{ color: gold, fontSize: "7px" }}
            >
              Skills
            </div>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-2.5">
                <div className="flex justify-between mb-0.5">
                  <span style={{ color: "#e2e8f0", fontSize: "8px" }}>
                    {s.name}
                  </span>
                  <span style={{ color: lightGold, fontSize: "7px" }}>
                    {s.level}
                  </span>
                </div>
                <div
                  className="h-1 rounded-full overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.1)" }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(90deg, ${gold}, ${lightGold})`,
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
              style={{ color: gold, fontSize: "7px" }}
            >
              Languages
            </div>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-2.5">
                <div className="flex justify-between mb-1">
                  <span style={{ color: "#e2e8f0", fontSize: "8px" }}>
                    {l.name}
                  </span>
                  <span style={{ color: "#94a3b8", fontSize: "7px" }}>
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
                          d <= lvl(l.level) ? gold : "rgba(255,255,255,0.15)",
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
      <main style={{ width: "67%", background: "#fff" }} className="p-6">
        {/* Name header */}
        <div className="mb-5">
          <h2
            style={{
              color: navy,
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "-0.3px",
            }}
          >
            {p.name || "Your Name"}
          </h2>
          <div
            style={{
              height: "2px",
              background: `linear-gradient(90deg, ${gold}, ${lightGold}, transparent)`,
              marginTop: "6px",
            }}
          />
        </div>

        {sectionOrder
          .filter(
            (s) => !["personalDetails", "skills", "languages"].includes(s),
          )
          .map((section) => {
            if (section === "aboutMe" && aboutMe?.trim())
              return (
                <section key="aboutMe" className="mb-5">
                  <h3
                    className="uppercase tracking-widest font-bold mb-3"
                    style={{ color: gold, fontSize: "8px" }}
                  >
                    Profile Summary
                  </h3>
                  <p
                    style={{
                      color: "#374151",
                      fontSize: "8.5px",
                      lineHeight: 1.6,
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                    }}
                  >
                    {aboutMe}
                  </p>
                </section>
              );
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-5">
                  <h3
                    className="uppercase tracking-widest font-bold mb-3"
                    style={{ color: gold, fontSize: "8px" }}
                  >
                    Education
                  </h3>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 pl-3"
                      style={{ borderLeft: `2px solid ${gold}60` }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: navy, fontSize: "10px" }}
                      >
                        {q.degree}
                      </div>
                      <div style={{ color: midNav, fontSize: "9px" }}>
                        {q.institution}
                        {q.grade ? ` · ${q.grade}` : ""}
                      </div>
                      <div style={{ color: "#9ca3af", fontSize: "8px" }}>
                        {q.year}
                      </div>
                    </div>
                  ))}
                </section>
              );
            if (section === "workExperience" && workExperience.length > 0)
              return (
                <section key="workExperience" className="mb-5">
                  <h3
                    className="uppercase tracking-widest font-bold mb-3"
                    style={{ color: gold, fontSize: "8px" }}
                  >
                    Professional Experience
                  </h3>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-4">
                      <div className="flex justify-between items-baseline">
                        <span
                          className="font-bold"
                          style={{ color: navy, fontSize: "10px" }}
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
                      <div style={{ color: gold, fontSize: "9px" }}>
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
                    className="uppercase tracking-widest font-bold mb-3"
                    style={{ color: gold, fontSize: "8px" }}
                  >
                    Key Projects
                  </h3>
                  {projects.map((pr, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2.5 p-2"
                      style={{
                        background: "#f8f9fc",
                        borderLeft: `3px solid ${gold}`,
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: navy, fontSize: "9px" }}
                      >
                        {pr.name}
                      </div>
                      {pr.technologies && (
                        <div style={{ color: gold, fontSize: "8px" }}>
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
                          style={{ color: midNav, fontSize: "7px" }}
                        >
                          {pr.link}
                        </a>
                      )}
                    </div>
                  ))}
                </section>
              );
            if (section === "references" && refs.length > 0)
              return (
                <section key="references" className="mb-5">
                  <h3
                    className="uppercase tracking-widest font-bold mb-3"
                    style={{ color: gold, fontSize: "8px" }}
                  >
                    References
                  </h3>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "8px",
                    }}
                  >
                    {refs.map((r, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <div
                        key={i}
                        className="p-2"
                        style={{
                          background: "#f8f9fc",
                          borderLeft: `3px solid ${gold}`,
                        }}
                      >
                        <div
                          style={{
                            color: navy,
                            fontSize: "9px",
                            fontWeight: 700,
                            wordBreak: "break-word",
                          }}
                        >
                          {r.name}
                        </div>
                        {r.position && (
                          <div style={{ color: gold, fontSize: "8px" }}>
                            {r.position}
                          </div>
                        )}
                        {r.company && (
                          <div style={{ color: "#374151", fontSize: "7.5px" }}>
                            {r.company}
                          </div>
                        )}
                        {r.phone && (
                          <div style={{ color: "#9ca3af", fontSize: "7px" }}>
                            {r.phone}
                          </div>
                        )}
                        {r.email && (
                          <div
                            style={{
                              color: "#9ca3af",
                              fontSize: "7px",
                              wordBreak: "break-word",
                            }}
                          >
                            {r.email}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            return null;
          })}
      </main>
    </div>
  );
}
