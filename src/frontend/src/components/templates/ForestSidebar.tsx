import type { Language, Reference } from "../../types/resume";
import { LangBars, SkillBars, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

const forestGreen = "#15803d";
const darkGreen = "#14532d";

export default function ForestSidebar({
  data,
  isPrint = false,
}: TemplateProps) {
  const {
    personalDetails: p,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    references,
    aboutMe,
    profilePictureUrl,
  } = data;
  const langs: Language[] = languages ?? [];
  const refs: Reference[] = references ?? [];
  const base = isPrint ? "text-[10px]" : "text-[9px] sm:text-[10px]";

  return (
    <div
      className={`${base} w-full`}
      style={{
        fontFamily: "system-ui, sans-serif",
        background: "#f0fdf4",
        minHeight: "297mm",
        boxSizing: "border-box",
        display: "flex",
      }}
    >
      {/* LEFT SIDEBAR */}
      <aside
        style={{
          width: "35%",
          background: `linear-gradient(180deg, ${darkGreen} 0%, ${forestGreen} 100%)`,
          padding: "22px 14px",
          boxSizing: "border-box",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "16px" }}>
          {profilePictureUrl ? (
            <img
              src={profilePictureUrl}
              alt="Profile"
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "3px solid rgba(167,243,208,0.7)",
                margin: "0 auto 8px",
                display: "block",
              }}
            />
          ) : (
            <div
              style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                background: "rgba(167,243,208,0.2)",
                border: "3px solid rgba(167,243,208,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 700,
                color: "#a7f3d0",
                margin: "0 auto 8px",
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            style={{
              color: "#ecfdf5",
              fontSize: "13px",
              fontWeight: 700,
              textAlign: "center",
              margin: 0,
              ...wrapStyle,
            }}
          >
            {p.name || "Your Name"}
          </h1>
        </div>
        <div style={{ marginBottom: "14px" }}>
          <h3
            style={{
              color: "#a7f3d0",
              fontSize: "7.5px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "1px",
              marginBottom: "8px",
            }}
          >
            Contact
          </h3>
          {[
            p.email,
            p.phone,
            p.nationality,
            p.cnic && `CNIC: ${p.cnic}`,
            p.dob && `DOB: ${p.dob}`,
            p.fatherName && `F/N: ${p.fatherName}`,
            p.religion,
          ]
            .filter(Boolean)
            .map((v, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  color: "#d1fae5",
                  fontSize: "7.5px",
                  marginBottom: "4px",
                  ...wrapStyle,
                }}
              >
                {v}
              </div>
            ))}
        </div>
        {skills.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: "#a7f3d0",
                fontSize: "7.5px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "8px",
              }}
            >
              Skills
            </h3>
            <SkillBars
              skills={skills}
              barColor="#4ade80"
              trackColor="rgba(255,255,255,0.15)"
              textColor="#d1fae5"
              labelColor="#a7f3d0"
            />
          </div>
        )}
        {langs.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: "#a7f3d0",
                fontSize: "7.5px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: "8px",
              }}
            >
              Languages
            </h3>
            <LangBars
              langs={langs}
              barColor="#4ade80"
              trackColor="rgba(255,255,255,0.15)"
              textColor="#d1fae5"
              labelColor="#a7f3d0"
            />
          </div>
        )}
      </aside>
      {/* RIGHT MAIN */}
      <main
        style={{
          flex: 1,
          padding: "22px 18px",
          boxSizing: "border-box",
          minWidth: 0,
        }}
      >
        {aboutMe?.trim() && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: forestGreen,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${forestGreen}`,
                paddingBottom: "4px",
                marginBottom: "8px",
              }}
            >
              About Me
            </h3>
            <p
              style={{
                color: "#1a2e1e",
                fontSize: "8.5px",
                lineHeight: 1.6,
                ...wrapStyle,
              }}
            >
              {aboutMe}
            </p>
          </div>
        )}
        {qualifications.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: forestGreen,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${forestGreen}`,
                paddingBottom: "4px",
                marginBottom: "8px",
              }}
            >
              Education
            </h3>
            {qualifications.map((q, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "8px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      color: "#1a2e1e",
                      fontWeight: 700,
                      fontSize: "9px",
                      ...wrapStyle,
                    }}
                  >
                    {q.degree}
                  </span>
                  <span
                    style={{
                      color: "#6b9e7a",
                      fontSize: "7.5px",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {q.year}
                  </span>
                </div>
                <div
                  style={{
                    color: forestGreen,
                    fontSize: "8.5px",
                    ...wrapStyle,
                  }}
                >
                  {q.institution}
                </div>
                {q.grade && (
                  <div style={{ color: "#6b7280", fontSize: "8px" }}>
                    Grade: {q.grade}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {workExperience.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: forestGreen,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${forestGreen}`,
                paddingBottom: "4px",
                marginBottom: "8px",
              }}
            >
              Experience
            </h3>
            {workExperience.map((w, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div
                key={i}
                style={{
                  marginBottom: "10px",
                  borderLeft: `3px solid ${forestGreen}`,
                  paddingLeft: "10px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      color: "#1a2e1e",
                      fontWeight: 700,
                      fontSize: "9.5px",
                      ...wrapStyle,
                    }}
                  >
                    {w.title}
                  </span>
                  <span
                    style={{
                      color: "#6b7280",
                      fontSize: "7.5px",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {w.startDate}
                    {w.endDate ? ` – ${w.endDate}` : ""}
                  </span>
                </div>
                <div
                  style={{
                    color: forestGreen,
                    fontSize: "8.5px",
                    fontStyle: "italic",
                    ...wrapStyle,
                  }}
                >
                  {w.company}
                </div>
                {w.description && (
                  <p
                    style={{
                      color: "#374151",
                      fontSize: "8.5px",
                      lineHeight: 1.5,
                      marginTop: "3px",
                      ...wrapStyle,
                    }}
                  >
                    {w.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
        {projects.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: forestGreen,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${forestGreen}`,
                paddingBottom: "4px",
                marginBottom: "8px",
              }}
            >
              Projects
            </h3>
            {projects.map((proj, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <div key={i} style={{ marginBottom: "8px" }}>
                <div
                  style={{
                    color: "#1a2e1e",
                    fontWeight: 700,
                    fontSize: "9px",
                    ...wrapStyle,
                  }}
                >
                  {proj.name}
                  {proj.technologies && (
                    <span style={{ color: "#6b7280", fontWeight: 400 }}>
                      {" "}
                      · {proj.technologies}
                    </span>
                  )}
                </div>
                {proj.description && (
                  <p
                    style={{
                      color: "#374151",
                      fontSize: "8.5px",
                      lineHeight: 1.5,
                      marginTop: "2px",
                      ...wrapStyle,
                    }}
                  >
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
        {refs.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: forestGreen,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${forestGreen}`,
                paddingBottom: "4px",
                marginBottom: "8px",
              }}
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
                <div key={i}>
                  <div
                    style={{
                      color: "#1a2e1e",
                      fontWeight: 700,
                      fontSize: "9px",
                      ...wrapStyle,
                    }}
                  >
                    {r.name}
                  </div>
                  {r.position && (
                    <div
                      style={{
                        color: forestGreen,
                        fontSize: "8.5px",
                        ...wrapStyle,
                      }}
                    >
                      {r.position}
                    </div>
                  )}
                  {r.company && (
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: "8px",
                        ...wrapStyle,
                      }}
                    >
                      {r.company}
                    </div>
                  )}
                  {r.phone && (
                    <div style={{ color: "#6b7280", fontSize: "8px" }}>
                      {r.phone}
                    </div>
                  )}
                  {r.email && (
                    <div
                      style={{
                        color: "#6b7280",
                        fontSize: "8px",
                        ...wrapStyle,
                      }}
                    >
                      {r.email}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
