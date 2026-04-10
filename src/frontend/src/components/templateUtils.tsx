import type { Language, Reference, ResumeData } from "../types/resume";

// ─── Level Helpers ─────────────────────────────────────────────────────────
export const levelPct = (level: string): number => {
  const map: Record<string, number> = {
    beginner: 20,
    elementary: 30,
    basic: 25,
    intermediate: 55,
    "upper-intermediate": 70,
    upper_intermediate: 70,
    advanced: 85,
    fluent: 90,
    proficient: 95,
    expert: 100,
    native: 100,
  };
  return map[level?.toLowerCase()?.trim()] ?? 50;
};

export const dotLevel = (level: string): number => {
  const map: Record<string, number> = {
    beginner: 1,
    elementary: 1,
    basic: 1,
    intermediate: 2,
    "upper-intermediate": 3,
    upper_intermediate: 3,
    advanced: 4,
    fluent: 4,
    proficient: 5,
    expert: 5,
    native: 5,
  };
  return map[level?.toLowerCase()?.trim()] ?? 3;
};

// ─── Shared Styles ──────────────────────────────────────────────────────────
export const wrapStyle: React.CSSProperties = {
  wordBreak: "break-word",
  overflowWrap: "break-word",
};

export const pageStyle: React.CSSProperties = {
  width: "210mm",
  minHeight: "297mm",
  boxSizing: "border-box",
};

// ─── Template Props ──────────────────────────────────────────────────────────
export interface TemplateProps {
  data: ResumeData;
  isPrint?: boolean;
}

// ─── Universal Sections Renderer ─────────────────────────────────────────────
// Used by simpler templates that just need all sections in a single column

interface SectionConfig {
  accent: string; // primary accent colour
  secondaryText: string; // muted text colour
  bodyText: string; // body text colour
  headerBorderColor?: string;
  fontFamily?: string;
}

interface AllSectionsProps {
  data: ResumeData;
  cfg: SectionConfig;
  isPrint?: boolean;
}

const SectionTitle = ({
  children,
  accent,
  style,
}: {
  children: React.ReactNode;
  accent: string;
  style?: React.CSSProperties;
}) => (
  <h2
    style={{
      color: accent,
      fontSize: "9px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "1.5px",
      borderBottom: `2px solid ${accent}`,
      paddingBottom: "4px",
      marginBottom: "8px",
      ...wrapStyle,
      ...style,
    }}
  >
    {children}
  </h2>
);

export function AllSections({
  data,
  cfg,
  isPrint: _isPrint,
}: AllSectionsProps) {
  const { accent, secondaryText, bodyText } = cfg;
  const {
    personalDetails: p,
    qualifications,
    workExperience,
    skills,
    projects,
    languages,
    references,
    aboutMe,
    sectionOrder,
  } = data;
  const langs: Language[] = languages ?? [];
  const refs: Reference[] = references ?? [];

  const sectionMap: Record<string, React.ReactNode> = {
    aboutMe: aboutMe?.trim() ? (
      <section key="aboutMe" style={{ marginBottom: "14px" }}>
        <SectionTitle accent={accent}>About Me</SectionTitle>
        <p
          style={{
            color: bodyText,
            fontSize: "9px",
            lineHeight: 1.6,
            ...wrapStyle,
          }}
        >
          {aboutMe}
        </p>
      </section>
    ) : null,

    qualifications:
      qualifications.length > 0 ? (
        <section key="qualifications" style={{ marginBottom: "14px" }}>
          <SectionTitle accent={accent}>Education</SectionTitle>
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
                    color: bodyText,
                    fontWeight: 700,
                    fontSize: "9px",
                    ...wrapStyle,
                  }}
                >
                  {q.degree}
                </span>
                <span
                  style={{
                    color: secondaryText,
                    fontSize: "8px",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {q.year}
                </span>
              </div>
              <div style={{ color: accent, fontSize: "8.5px", ...wrapStyle }}>
                {q.institution}
              </div>
              {q.grade && (
                <div style={{ color: secondaryText, fontSize: "8px" }}>
                  Grade: {q.grade}
                </div>
              )}
            </div>
          ))}
        </section>
      ) : null,

    workExperience:
      workExperience.length > 0 ? (
        <section key="workExperience" style={{ marginBottom: "14px" }}>
          <SectionTitle accent={accent}>Work Experience</SectionTitle>
          {workExperience.map((w, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "10px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <span
                  style={{
                    color: bodyText,
                    fontWeight: 700,
                    fontSize: "9.5px",
                    ...wrapStyle,
                  }}
                >
                  {w.title}
                </span>
                <span
                  style={{
                    color: secondaryText,
                    fontSize: "8px",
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
                  color: accent,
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
                    color: bodyText,
                    fontSize: "8.5px",
                    lineHeight: 1.55,
                    marginTop: "3px",
                    ...wrapStyle,
                  }}
                >
                  {w.description}
                </p>
              )}
            </div>
          ))}
        </section>
      ) : null,

    skills:
      skills.length > 0 ? (
        <section key="skills" style={{ marginBottom: "14px" }}>
          <SectionTitle accent={accent}>Skills</SectionTitle>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px" }}>
            {skills.map((s, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: bodyText, fontSize: "9px" }}>
                {s.name}
                {s.level ? (
                  <span style={{ color: secondaryText }}> · {s.level}</span>
                ) : (
                  ""
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,

    projects:
      projects.length > 0 ? (
        <section key="projects" style={{ marginBottom: "14px" }}>
          <SectionTitle accent={accent}>Projects</SectionTitle>
          {projects.map((proj, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: stable
            <div key={i} style={{ marginBottom: "8px" }}>
              <div
                style={{
                  color: bodyText,
                  fontWeight: 700,
                  fontSize: "9px",
                  ...wrapStyle,
                }}
              >
                {proj.name}
                {proj.technologies && (
                  <span style={{ color: secondaryText, fontWeight: 400 }}>
                    {" "}
                    · {proj.technologies}
                  </span>
                )}
              </div>
              {proj.description && (
                <p
                  style={{
                    color: bodyText,
                    fontSize: "8.5px",
                    lineHeight: 1.5,
                    marginTop: "2px",
                    ...wrapStyle,
                  }}
                >
                  {proj.description}
                </p>
              )}
              {proj.link && (
                <div
                  style={{
                    color: accent,
                    fontSize: "7.5px",
                    marginTop: "2px",
                    ...wrapStyle,
                  }}
                >
                  {proj.link}
                </div>
              )}
            </div>
          ))}
        </section>
      ) : null,

    languages:
      langs.length > 0 ? (
        <section key="languages" style={{ marginBottom: "14px" }}>
          <SectionTitle accent={accent}>Languages</SectionTitle>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px" }}>
            {langs.map((l, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: stable
              <span key={i} style={{ color: bodyText, fontSize: "9px" }}>
                {l.name}
                {l.level ? (
                  <span style={{ color: secondaryText }}> · {l.level}</span>
                ) : (
                  ""
                )}
              </span>
            ))}
          </div>
        </section>
      ) : null,

    references:
      refs.length > 0 ? (
        <section key="references" style={{ marginBottom: "14px" }}>
          <SectionTitle accent={accent}>References</SectionTitle>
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
                    color: bodyText,
                    fontWeight: 700,
                    fontSize: "9px",
                    ...wrapStyle,
                  }}
                >
                  {r.name}
                </div>
                {r.position && (
                  <div
                    style={{ color: accent, fontSize: "8.5px", ...wrapStyle }}
                  >
                    {r.position}
                  </div>
                )}
                {r.company && (
                  <div
                    style={{
                      color: secondaryText,
                      fontSize: "8px",
                      ...wrapStyle,
                    }}
                  >
                    {r.company}
                  </div>
                )}
                {r.phone && (
                  <div style={{ color: secondaryText, fontSize: "8px" }}>
                    {r.phone}
                  </div>
                )}
                {r.email && (
                  <div
                    style={{
                      color: secondaryText,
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
        </section>
      ) : null,
  };

  return (
    <>
      {/* Personal Info row */}
      {(p.fatherName || p.religion || p.cnic || p.dob) && (
        <section style={{ marginBottom: "14px" }}>
          <SectionTitle accent={accent}>Personal Details</SectionTitle>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px" }}>
            {p.fatherName && (
              <span style={{ color: bodyText, fontSize: "8.5px" }}>
                Father: <strong>{p.fatherName}</strong>
              </span>
            )}
            {p.cnic && (
              <span style={{ color: bodyText, fontSize: "8.5px" }}>
                CNIC: <strong>{p.cnic}</strong>
              </span>
            )}
            {p.dob && (
              <span style={{ color: bodyText, fontSize: "8.5px" }}>
                DOB: <strong>{p.dob}</strong>
              </span>
            )}
            {p.religion && (
              <span style={{ color: bodyText, fontSize: "8.5px" }}>
                Religion: <strong>{p.religion}</strong>
              </span>
            )}
          </div>
        </section>
      )}
      {sectionOrder
        .filter((s) => s !== "personalDetails")
        .map((section) => sectionMap[section])}
    </>
  );
}

// ─── Skill Bars (sidebar style) ──────────────────────────────────────────────
interface SkillBarsProps {
  skills: { name: string; level: string }[];
  barColor: string;
  trackColor: string;
  textColor: string;
  labelColor: string;
}

export function SkillBars({
  skills,
  barColor,
  trackColor,
  textColor,
  labelColor,
}: SkillBarsProps) {
  return (
    <>
      {skills.map((s, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: stable
        <div key={i} style={{ marginBottom: "7px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "4px",
              marginBottom: "2px",
            }}
          >
            <span
              style={{
                color: textColor,
                fontSize: "8px",
                fontWeight: 600,
                ...wrapStyle,
              }}
            >
              {s.name}
            </span>
            <span style={{ color: labelColor, fontSize: "7px", flexShrink: 0 }}>
              {s.level}
            </span>
          </div>
          <div
            style={{
              background: trackColor,
              height: "4px",
              borderRadius: "2px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                background: barColor,
                height: "100%",
                width: `${levelPct(s.level)}%`,
                borderRadius: "2px",
              }}
            />
          </div>
        </div>
      ))}
    </>
  );
}

// ─── Dot Ratings ──────────────────────────────────────────────────────────────
interface DotRatingsProps {
  items: { name: string; level: string }[];
  dotColor: string;
  emptyColor: string;
  textColor: string;
}

export function DotRatings({
  items,
  dotColor,
  emptyColor,
  textColor,
}: DotRatingsProps) {
  return (
    <>
      {items.map((s, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: stable
        <div
          key={i}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "6px",
            gap: "6px",
          }}
        >
          <span style={{ color: textColor, fontSize: "8px", ...wrapStyle }}>
            {s.name}
          </span>
          <div style={{ display: "flex", gap: "2px", flexShrink: 0 }}>
            {[1, 2, 3, 4, 5].map((d) => (
              <div
                key={d}
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: d <= dotLevel(s.level) ? dotColor : emptyColor,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

// ─── Language Bars ────────────────────────────────────────────────────────────
interface LangBarsProps {
  langs: Language[];
  barColor: string;
  trackColor: string;
  textColor: string;
  labelColor: string;
}

export function LangBars({
  langs,
  barColor,
  trackColor,
  textColor,
  labelColor,
}: LangBarsProps) {
  return (
    <>
      {langs.map((l, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: stable
        <div key={i} style={{ marginBottom: "8px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "3px",
              gap: "4px",
            }}
          >
            <span
              style={{
                color: textColor,
                fontSize: "8px",
                fontWeight: 600,
                ...wrapStyle,
              }}
            >
              {l.name}
            </span>
            <span style={{ color: labelColor, fontSize: "7px", flexShrink: 0 }}>
              {l.level}
            </span>
          </div>
          <div
            style={{
              background: trackColor,
              height: "5px",
              borderRadius: "3px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                background: barColor,
                height: "100%",
                width: `${levelPct(l.level)}%`,
                borderRadius: "3px",
              }}
            />
          </div>
        </div>
      ))}
    </>
  );
}

// ─── Contact Row (for header contact info) ───────────────────────────────────
interface ContactInfoProps {
  personalDetails: ResumeData["personalDetails"];
  color: string;
  fontSize?: string;
  separator?: string;
}

export function ContactRow({
  personalDetails: p,
  color,
  fontSize = "8px",
  separator = " · ",
}: ContactInfoProps) {
  const items = [
    p.email,
    p.phone,
    p.nationality,
    p.cnic && `CNIC: ${p.cnic}`,
    p.dob && `DOB: ${p.dob}`,
    p.fatherName && `F/N: ${p.fatherName}`,
    p.religion,
  ].filter(Boolean);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "2px 0px",
        color,
        fontSize,
        ...wrapStyle,
      }}
    >
      {items.map((item, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: stable
        <span key={i}>
          {i > 0 && <span style={{ opacity: 0.5 }}>{separator}</span>}
          {item}
        </span>
      ))}
    </div>
  );
}

// ─── Sidebar Personal Info ────────────────────────────────────────────────────
interface SidebarPersonalInfoProps {
  personalDetails: ResumeData["personalDetails"];
  labelColor: string;
  valueColor: string;
}

export function SidebarPersonalInfo({
  personalDetails: p,
  labelColor,
  valueColor,
}: SidebarPersonalInfoProps) {
  const items = [
    { label: "Email", val: p.email },
    { label: "Phone", val: p.phone },
    { label: "CNIC", val: p.cnic },
    { label: "DOB", val: p.dob },
    { label: "Father", val: p.fatherName },
    { label: "Religion", val: p.religion },
    { label: "Nationality", val: p.nationality },
  ].filter((x) => x.val);

  return (
    <>
      {items.map((x, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: stable
        <div key={i} style={{ marginBottom: "5px" }}>
          <span
            style={{
              color: labelColor,
              fontSize: "7px",
              fontWeight: 600,
              textTransform: "uppercase",
              display: "block",
            }}
          >
            {x.label}
          </span>
          <span style={{ color: valueColor, fontSize: "8px", ...wrapStyle }}>
            {x.val}
          </span>
        </div>
      ))}
    </>
  );
}
