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

const Dots = ({ level, fill }: { level: string; fill: string }) => (
  <div className="flex gap-0.5 mt-0.5">
    {[1, 2, 3, 4, 5].map((d) => (
      <div
        key={d}
        className="w-2 h-2 rounded-full"
        style={{
          background: d <= lvl(level) ? fill : "rgba(255,255,255,0.25)",
        }}
      />
    ))}
  </div>
);

const Bar = ({ level, fill }: { level: string; fill: string }) => (
  <div
    className="h-1 rounded-full mt-0.5 overflow-hidden"
    style={{ background: "rgba(255,255,255,0.2)" }}
  >
    <div
      className="h-full rounded-full"
      style={{ background: fill, width: `${lvl(level) * 20}%` }}
    />
  </div>
);

export default function PurpleMajestic({ data, isPrint = false }: Props) {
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
  const accentDark = "#4c1d95";
  const accentMid = "#7c3aed";
  const accentLight = "#ede9fe";

  return (
    <div
      className={`${fs} w-full h-full flex`}
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background: "#faf5ff",
        minHeight: "100%",
      }}
    >
      {/* LEFT SIDEBAR */}
      <aside
        style={{
          width: "32%",
          background: `linear-gradient(175deg, ${accentDark} 0%, ${accentMid} 55%, #5b21b6 100%)`,
          minHeight: "100%",
        }}
        className="flex flex-col"
      >
        {/* Photo & Name */}
        <div
          className="flex flex-col items-center pt-7 pb-5 px-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.15)" }}
        >
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
              style={{
                border: "3px solid rgba(255,255,255,0.5)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.2)",
                fontSize: "32px",
                color: "#ede9fe",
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
              style={{ color: "#ddd6fe", fontSize: "7px" }}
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
            className="uppercase tracking-widest font-bold mb-2"
            style={{ color: "#c4b5fd", fontSize: "7px" }}
          >
            Contact
          </div>
          {[
            { icon: "✉", val: p.email },
            { icon: "☎", val: p.phone },
            { icon: "🪪", val: p.cnic },
            { icon: "🎂", val: p.dob ? `DOB: ${p.dob}` : "" },
            { icon: "👤", val: p.fatherName ? `F/N: ${p.fatherName}` : "" },
            { icon: "✦", val: p.religion },
            { icon: "🌍", val: p.nationality },
          ]
            .filter((x) => x.val)
            .map((x, i) => (
              <div key={i} className="flex items-start gap-1.5 mb-1">
                <span
                  style={{
                    color: "#c4b5fd",
                    fontSize: "9px",
                    marginTop: "1px",
                  }}
                >
                  {x.icon}
                </span>
                <span
                  style={{
                    color: "#f3e8ff",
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
              style={{ color: "#c4b5fd", fontSize: "7px" }}
            >
              Skills
            </div>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-2.5">
                <div style={{ color: "#f3e8ff", fontSize: "8px" }}>
                  {s.name}
                </div>
                <Dots level={s.level} fill="#e9d5ff" />
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {langs.length > 0 && (
          <div className="px-4 py-4">
            <div
              className="uppercase tracking-widest font-bold mb-3"
              style={{ color: "#c4b5fd", fontSize: "7px" }}
            >
              Languages
            </div>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} className="mb-2.5">
                <div className="flex justify-between">
                  <span style={{ color: "#f3e8ff", fontSize: "8px" }}>
                    {l.name}
                  </span>
                  <span style={{ color: "#ddd6fe", fontSize: "7px" }}>
                    {l.level}
                  </span>
                </div>
                <Bar level={l.level} fill="#e9d5ff" />
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* RIGHT MAIN */}
      <main style={{ width: "68%", background: "#fff" }} className="p-6">
        <div
          className="mb-5 pb-3"
          style={{ borderBottom: `3px solid ${accentMid}` }}
        >
          <h2
            className="font-bold"
            style={{
              color: accentDark,
              fontSize: "22px",
              letterSpacing: "-0.3px",
            }}
          >
            {p.name || "Your Name"}
          </h2>
          {p.nationality && (
            <div
              className="mt-0.5 uppercase tracking-widest"
              style={{ color: "#9ca3af", fontSize: "7px" }}
            >
              {p.nationality}
            </div>
          )}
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
                      color: accentMid,
                      fontSize: "8px",
                      borderBottom: `1px solid ${accentLight}`,
                    }}
                  >
                    Education
                  </h3>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div key={i} className="mb-3 flex gap-2.5">
                      <div className="flex-shrink-0 flex flex-col items-center mt-1">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ background: accentMid }}
                        />
                        {i < qualifications.length - 1 && (
                          <div
                            className="w-px flex-1 mt-0.5"
                            style={{ background: accentLight }}
                          />
                        )}
                      </div>
                      <div className="pb-2">
                        <div
                          className="font-bold"
                          style={{ color: "#1e1b4b", fontSize: "10px" }}
                        >
                          {q.degree}
                        </div>
                        <div style={{ color: accentMid, fontSize: "9px" }}>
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
                      color: accentMid,
                      fontSize: "8px",
                      borderBottom: `1px solid ${accentLight}`,
                    }}
                  >
                    Experience
                  </h3>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-4 pl-3"
                      style={{ borderLeft: `2px solid ${accentLight}` }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#1e1b4b", fontSize: "10px" }}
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
                      <div style={{ color: accentMid, fontSize: "9px" }}>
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
                      color: accentMid,
                      fontSize: "8px",
                      borderBottom: `1px solid ${accentLight}`,
                    }}
                  >
                    Projects
                  </h3>
                  {projects.map((p2, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 p-2 rounded-lg"
                      style={{
                        background: accentLight,
                        borderLeft: `3px solid ${accentMid}`,
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: accentDark, fontSize: "9px" }}
                      >
                        {p2.name}
                      </div>
                      {p2.technologies && (
                        <div
                          style={{
                            color: accentMid,
                            fontSize: "8px",
                            fontStyle: "italic",
                          }}
                        >
                          {p2.technologies}
                        </div>
                      )}
                      {p2.description && (
                        <p
                          style={{
                            color: "#374151",
                            fontSize: "8px",
                            lineHeight: 1.5,
                          }}
                          className="mt-0.5"
                        >
                          {p2.description}
                        </p>
                      )}
                      {p2.link && (
                        <a
                          href={p2.link}
                          style={{ color: accentMid, fontSize: "7px" }}
                        >
                          {p2.link}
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
