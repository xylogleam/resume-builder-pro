import type { Language, Reference } from "../../types/resume";
import { AllSections, LangBars, SkillBars, wrapStyle } from "../templateUtils";
import type { TemplateProps } from "../templateUtils";

const navy = "#1B2A4A";
const accentBlue = "#4A90D9";

export default function NavySplit({ data, isPrint = false }: TemplateProps) {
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
        background: "#f8fafc",
        minHeight: "297mm",
        boxSizing: "border-box",
        display: "flex",
      }}
    >
      <aside
        style={{
          width: "36%",
          background: `linear-gradient(180deg, ${navy} 0%, #243555 100%)`,
          padding: "22px 14px",
          boxSizing: "border-box",
          minWidth: 0,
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
                border: `3px solid ${accentBlue}`,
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
                background: "rgba(74,144,217,0.25)",
                border: `3px solid ${accentBlue}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 700,
                color: "#fff",
                margin: "0 auto 8px",
              }}
            >
              {(p.name || "?")[0]?.toUpperCase()}
            </div>
          )}
          <h1
            style={{
              color: "#fff",
              fontSize: "13px",
              fontWeight: 700,
              margin: 0,
              textAlign: "center",
              ...wrapStyle,
            }}
          >
            {p.name || "Your Name"}
          </h1>
        </div>
        <div style={{ marginBottom: "14px" }}>
          <h3
            style={{
              color: accentBlue,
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
                  color: "#B0C8E8",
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
                color: accentBlue,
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
              barColor={accentBlue}
              trackColor="rgba(255,255,255,0.15)"
              textColor="#dde8f5"
              labelColor="#8aadcc"
            />
          </div>
        )}
        {langs.length > 0 && (
          <div style={{ marginBottom: "14px" }}>
            <h3
              style={{
                color: accentBlue,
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
              barColor={accentBlue}
              trackColor="rgba(255,255,255,0.15)"
              textColor="#dde8f5"
              labelColor="#8aadcc"
            />
          </div>
        )}
      </aside>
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
                color: navy,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${navy}`,
                paddingBottom: "4px",
                marginBottom: "8px",
              }}
            >
              About Me
            </h3>
            <p
              style={{
                color: "#374151",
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
                color: navy,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${navy}`,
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
                      color: navy,
                      fontWeight: 700,
                      fontSize: "9px",
                      ...wrapStyle,
                    }}
                  >
                    {q.degree}
                  </span>
                  <span
                    style={{
                      color: "#6b7280",
                      fontSize: "7.5px",
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {q.year}
                  </span>
                </div>
                <div
                  style={{ color: accentBlue, fontSize: "8.5px", ...wrapStyle }}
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
                color: navy,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${navy}`,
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
                  borderLeft: `3px solid ${accentBlue}`,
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
                      color: navy,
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
                    color: accentBlue,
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
                color: navy,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${navy}`,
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
                    color: navy,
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
                color: navy,
                fontSize: "9px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                borderBottom: `2px solid ${navy}`,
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
                      color: navy,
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
                        color: accentBlue,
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
