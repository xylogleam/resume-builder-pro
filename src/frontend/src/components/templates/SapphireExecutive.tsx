import type { Language, ResumeData } from "../../types/resume";
interface Props {
  data: ResumeData;
  isPrint?: boolean;
}

export default function SapphireExecutive({ data, isPrint = false }: Props) {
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

  return (
    <div
      className={`${base} w-full h-full`}
      style={{
        fontFamily: "'Segoe UI', Arial, sans-serif",
        background: "#fff",
      }}
    >
      {/* Sapphire top band */}
      <header
        style={{
          background: "linear-gradient(135deg, #1D4ED8 0%, #1e40af 100%)",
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
                color: "#bfdbfe",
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
            <h1
              className="font-bold text-white"
              style={{ fontSize: "22px", letterSpacing: "0.5px" }}
            >
              {personalDetails.name || "Your Name"}
            </h1>
            {personalDetails.nationality && (
              <div
                style={{ color: "#bfdbfe", fontSize: "8px" }}
                className="uppercase tracking-widest mt-1"
              >
                {personalDetails.nationality}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 3-column info bar */}
      <div
        style={{ background: "#dbeafe" }}
        className="px-6 py-2 grid grid-cols-3 gap-2"
      >
        <div>
          <div
            style={{ color: "#1D4ED8", fontSize: "7px" }}
            className="uppercase font-bold mb-0.5"
          >
            Contact
          </div>
          {personalDetails.email && (
            <div style={{ color: "#1e3a8a", fontSize: "8px" }}>
              ✉ {personalDetails.email}
            </div>
          )}
          {personalDetails.phone && (
            <div style={{ color: "#1e3a8a", fontSize: "8px" }}>
              📞 {personalDetails.phone}
            </div>
          )}
        </div>
        <div>
          <div
            style={{ color: "#1D4ED8", fontSize: "7px" }}
            className="uppercase font-bold mb-0.5"
          >
            Personal
          </div>
          {personalDetails.cnic && (
            <div style={{ color: "#1e3a8a", fontSize: "8px" }}>
              🪪 {personalDetails.cnic}
            </div>
          )}
          {personalDetails.dob && (
            <div style={{ color: "#1e3a8a", fontSize: "8px" }}>
              🎂 {personalDetails.dob}
            </div>
          )}
          {personalDetails.fatherName && (
            <div style={{ color: "#1e3a8a", fontSize: "8px" }}>
              👤 {personalDetails.fatherName}
            </div>
          )}
        </div>
        <div>
          <div
            style={{ color: "#1D4ED8", fontSize: "7px" }}
            className="uppercase font-bold mb-0.5"
          >
            Details
          </div>
          {personalDetails.religion && (
            <div style={{ color: "#1e3a8a", fontSize: "8px" }}>
              ☪ {personalDetails.religion}
            </div>
          )}
          {personalDetails.nationality && (
            <div style={{ color: "#1e3a8a", fontSize: "8px" }}>
              🌍 {personalDetails.nationality}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 py-3">
        {sectionOrder
          .filter((s) => s !== "personalDetails")
          .map((section) => {
            if (section === "qualifications" && qualifications.length > 0)
              return (
                <section key="qualifications" className="mb-4">
                  <h3
                    className="font-bold uppercase tracking-widest mb-2 px-2 py-1 text-white"
                    style={{ background: "#1D4ED8", fontSize: "8px" }}
                  >
                    Education
                  </h3>
                  {qualifications.map((q, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2 pl-2"
                      style={{ borderLeft: "3px solid #bfdbfe" }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#1e3a8a", fontSize: "9px" }}
                      >
                        {q.degree}
                      </div>
                      <div style={{ color: "#1D4ED8", fontSize: "8px" }}>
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
                    className="font-bold uppercase tracking-widest mb-2 px-2 py-1 text-white"
                    style={{ background: "#1D4ED8", fontSize: "8px" }}
                  >
                    Experience
                  </h3>
                  {workExperience.map((w, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-3 pl-2"
                      style={{ borderLeft: "3px solid #93c5fd" }}
                    >
                      <div className="flex justify-between items-start">
                        <span
                          className="font-bold"
                          style={{ color: "#1e3a8a", fontSize: "9px" }}
                        >
                          {w.title}
                        </span>
                        <span style={{ color: "#9ca3af", fontSize: "7px" }}>
                          {w.startDate}
                          {w.endDate ? ` – ${w.endDate}` : ""}
                        </span>
                      </div>
                      <div style={{ color: "#1D4ED8", fontSize: "8px" }}>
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
            if (section === "skills" && skills.length > 0)
              return (
                <section key="skills" className="mb-4">
                  <h3
                    className="font-bold uppercase tracking-widest mb-2 px-2 py-1 text-white"
                    style={{ background: "#1D4ED8", fontSize: "8px" }}
                  >
                    Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((s, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-full text-[8px] font-medium"
                        style={{
                          background: "#eff6ff",
                          color: "#1D4ED8",
                          border: "1px solid #bfdbfe",
                        }}
                      >
                        {s.name}
                        {s.level ? ` · ${s.level}` : ""}
                      </span>
                    ))}
                  </div>
                </section>
              );
            if (section === "projects" && projects.length > 0)
              return (
                <section key="projects" className="mb-4">
                  <h3
                    className="font-bold uppercase tracking-widest mb-2 px-2 py-1 text-white"
                    style={{ background: "#1D4ED8", fontSize: "8px" }}
                  >
                    Projects
                  </h3>
                  {projects.map((p, i) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: stable
                    <div
                      key={i}
                      className="mb-2 p-2 rounded"
                      style={{
                        background: "#eff6ff",
                        border: "1px solid #dbeafe",
                      }}
                    >
                      <div
                        className="font-bold"
                        style={{ color: "#1e3a8a", fontSize: "9px" }}
                      >
                        {p.name}
                      </div>
                      {p.technologies && (
                        <div style={{ color: "#1D4ED8", fontSize: "7px" }}>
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
                          style={{ color: "#1D4ED8", fontSize: "7px" }}
                        >
                          {p.link}
                        </a>
                      )}
                    </div>
                  ))}
                </section>
              );
            if (section === "languages" && langs.length > 0)
              return (
                <section key="languages" className="mb-4">
                  <h3
                    className="font-bold uppercase tracking-widest mb-2 px-2 py-1 text-white"
                    style={{ background: "#1D4ED8", fontSize: "8px" }}
                  >
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {langs.map((l, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: stable
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[8px]"
                        style={{
                          background: "#eff6ff",
                          color: "#1D4ED8",
                          border: "1px solid #bfdbfe",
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
