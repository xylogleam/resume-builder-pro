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

export default function ParisFashion({ data, isPrint = false }: Props) {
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
  const rose = "#be185d";
  const darkRose = "#881337";

  return (
    <div
      className={`${fs} w-full h-full`}
      style={{
        fontFamily: "'Georgia', 'Didot', serif",
        background: "#fffbfc",
        color: "#1c0a12",
      }}
    >
      {/* ELEGANT CENTER HEADER */}
      <header
        style={{
          background:
            "linear-gradient(135deg, #4a0020 0%, #881337 50%, #be185d 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative flex flex-col items-center py-6 px-4">
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
              style={{
                border: "4px solid rgba(255,255,255,0.8)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              }}
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: "rgba(255,255,255,0.15)",
                color: "#fff",
                fontSize: "28px",
                fontWeight: 700,
                border: "3px solid rgba(255,255,255,0.5)",
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            className="mt-3 text-center font-bold tracking-wide"
            style={{ color: "#fff", fontSize: "20px", letterSpacing: "2px" }}
          >
            {p.name || "Your Name"}
          </h1>
          <div
            className="mt-1 flex flex-wrap justify-center gap-3"
            style={{ color: "rgba(255,255,255,0.8)", fontSize: "8px" }}
          >
            {p.email && <span>✉ {p.email}</span>}
            {p.phone && <span>☎ {p.phone}</span>}
            {p.nationality && <span>{p.nationality}</span>}
            {p.dob && <span>📅 {p.dob}</span>}
            {p.cnic && <span>🪪 {p.cnic}</span>}
            {p.fatherName && <span>F/N: {p.fatherName}</span>}
            {p.religion && <span>{p.religion}</span>}
          </div>
        </div>
      </header>

      {/* THREE COLUMN */}
      <div style={{ display: "flex", gap: 0 }}>
        {/* LEFT: edu */}
        <div
          className="py-5 px-4"
          style={{ width: "33%", borderRight: "1px solid #fce7f3" }}
        >
          {qualifications.length > 0 && (
            <div className="mb-5">
              <h2
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: rose,
                  fontSize: "8px",
                  borderBottom: "1px solid #fce7f3",
                }}
              >
                Education
              </h2>
              {qualifications.map((q, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-3">
                  <div
                    className="font-bold"
                    style={{ color: darkRose, fontSize: "9px" }}
                  >
                    {q.degree}
                  </div>
                  <div style={{ color: rose, fontSize: "8px" }}>
                    {q.institution}
                  </div>
                  <div style={{ color: "#9ca3af", fontSize: "7px" }}>
                    {q.year}
                    {q.grade ? ` · ${q.grade}` : ""}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* MIDDLE: exp + projects */}
        <main
          className="py-5 px-4"
          style={{ width: "34%", borderRight: "1px solid #fce7f3" }}
        >
          {workExperience.length > 0 && (
            <div className="mb-5">
              <h2
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: rose,
                  fontSize: "8px",
                  borderBottom: "1px solid #fce7f3",
                }}
              >
                Experience
              </h2>
              {workExperience.map((w, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-3">
                  <div
                    className="font-bold"
                    style={{ color: darkRose, fontSize: "9px" }}
                  >
                    {w.title}
                  </div>
                  <div
                    style={{
                      color: rose,
                      fontSize: "8px",
                      fontStyle: "italic",
                    }}
                  >
                    {w.company}
                  </div>
                  <div style={{ color: "#9ca3af", fontSize: "7px" }}>
                    {w.startDate}
                    {w.endDate ? ` – ${w.endDate}` : ""}
                  </div>
                  {w.description && (
                    <p
                      style={{
                        color: "#374151",
                        fontSize: "8px",
                        lineHeight: 1.5,
                      }}
                      className="mt-0.5"
                    >
                      {w.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
          {projects.length > 0 && (
            <div>
              <h2
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: rose,
                  fontSize: "8px",
                  borderBottom: "1px solid #fce7f3",
                }}
              >
                Projects
              </h2>
              {projects.map((pr, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div
                    className="font-bold"
                    style={{ color: darkRose, fontSize: "9px" }}
                  >
                    {pr.name}
                  </div>
                  {pr.technologies && (
                    <div
                      style={{
                        color: rose,
                        fontSize: "7px",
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
                        fontSize: "7px",
                        lineHeight: 1.5,
                      }}
                      className="mt-0.5"
                    >
                      {pr.description}
                    </p>
                  )}
                  {pr.link && (
                    <a href={pr.link} style={{ color: rose, fontSize: "7px" }}>
                      {pr.link}
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>

        {/* RIGHT: skills + languages */}
        <div className="py-5 px-4" style={{ width: "33%" }}>
          {skills.length > 0 && (
            <div className="mb-5">
              <h2
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: rose,
                  fontSize: "8px",
                  borderBottom: "1px solid #fce7f3",
                }}
              >
                Skills
              </h2>
              {skills.map((s, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2">
                  <div className="flex justify-between mb-0.5">
                    <span style={{ color: "#1c0a12", fontSize: "8px" }}>
                      {s.name}
                    </span>
                    <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                      {s.level}
                    </span>
                  </div>
                  <div
                    className="h-1 rounded-full overflow-hidden"
                    style={{ background: "#fce7f3" }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        background: rose,
                        width: `${lvl(s.level) * 20}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          {langs.length > 0 && (
            <div>
              <h2
                className="font-bold uppercase tracking-widest mb-3 pb-1"
                style={{
                  color: rose,
                  fontSize: "8px",
                  borderBottom: "1px solid #fce7f3",
                }}
              >
                Languages
              </h2>
              {langs.map((l, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: stable
                <div key={i} className="mb-2.5">
                  <div className="flex justify-between mb-1">
                    <span style={{ color: "#1c0a12", fontSize: "8px" }}>
                      {l.name}
                    </span>
                    <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                      {l.level}
                    </span>
                  </div>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((d) => (
                      <div
                        key={d}
                        className="flex-1 h-1 rounded-full"
                        style={{
                          background: d <= lvl(l.level) ? rose : "#fce7f3",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* absorb sectionOrder to avoid unused var lint */}
      <div style={{ display: "none" }}>{sectionOrder.join(",")}</div>
    </div>
  );
}
