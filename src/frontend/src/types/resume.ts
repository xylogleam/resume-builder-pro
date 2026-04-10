export interface PersonalDetails {
  name: string;
  cnic: string;
  dob: string;
  fatherName: string;
  religion: string;
  nationality: string;
  email: string;
  phone: string;
}

export interface Qualification {
  degree: string;
  institution: string;
  year: string;
  grade: string;
}

export interface WorkExperience {
  title: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface Skill {
  name: string;
  level: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string;
  link: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface Reference {
  name: string;
  position: string;
  company: string;
  phone: string;
  email: string;
}

export interface ResumeData {
  personalDetails: PersonalDetails;
  profilePictureUrl: string;
  aboutMe: string;
  qualifications: Qualification[];
  workExperience: WorkExperience[];
  skills: Skill[];
  projects: Project[];
  languages?: Language[];
  references?: Reference[];
  sectionOrder: string[];
}

export type ResumeId = string;
export type Timestamp = bigint;

export interface Resume {
  id: ResumeId;
  title: string;
  template: string;
  data: ResumeData;
  createdAt: Timestamp;
  lastModified: Timestamp;
}

export interface ResumeSummary {
  id: ResumeId;
  title: string;
  template: string;
  lastModified: Timestamp;
}

export type TemplateId =
  | "classic"
  | "modern"
  | "minimal"
  | "executive_navy"
  | "corporate_blue"
  | "forest_green"
  | "burgundy_classic"
  | "slate_modern"
  | "purple_professional"
  | "warm_orange"
  | "teal_executive"
  | "rose_gold"
  | "carbon_dark"
  | "cobalt_blue"
  | "emerald_elegant"
  | "crimson_bold"
  | "midnight_blue"
  | "copper_luxe"
  | "sage_professional"
  | "indigo_modern"
  | "stone_gray"
  | "violet_corporate"
  | "ocean_blue"
  | "terracotta"
  | "charcoal_modern"
  | "steel_blue"
  | "olive_executive"
  | "ruby_red"
  | "navy_timeline"
  | "plum_sidebar"
  | "green_minimal"
  | "gold_executive"
  | "dark_teal_card"
  | "coral_modern"
  | "slate_timeline"
  | "brown_classic"
  | "cyan_tech"
  | "lavender_clean"
  | "deep_red_bold"
  | "blue_gray_pro"
  | "pine_green"
  | "amber_warm"
  | "navy_split"
  | "magenta_creative"
  | "charcoal_card"
  | "sea_green_clean"
  | "dark_purple_pro"
  | "tan_classic"
  | "electric_blue"
  | "forest_sidebar"
  | "cream_elegant"
  | "graphite_modern"
  | "bold_crimson"
  | "vibrant_orange"
  | "royal_purple"
  | "golden_academic"
  | "hot_pink_creative"
  | "deep_ocean"
  | "sunset_gradient"
  | "mint_fresh"
  | "ink_black"
  | "azure_clean"
  | "berlin_modern"
  | "tokyo_tech"
  | "london_finance"
  | "new_york_creative"
  | "dubai_luxury"
  | "paris_fashion"
  | "silicon_valley"
  | "medical_pro"
  | "educator_classic"
  | "legal_professional"
  | "engineer_blueprint"
  | "marketing_vibrant"
  | "hr_executive"
  | "freelancer_portfolio"
  | "graduate_fresh"
  | "azure_timeline"
  | "neon_cyberpunk"
  | "royal_purple_classic"
  | "sunrise_gradient"
  | "dark_elegance"
  | "fresh_lime"
  | "pink_modern"
  | "copper_business"
  | "ultra_minimal"
  | "photo_sidebar"
  | "two_pane_modern"
  | "academic_research"
  | "architect_design"
  | "boutique_style"
  | "tech_startup"
  | "purple_majestic"
  | "crimson_elite"
  | "teal_professional"
  | "ocean_blue_modern"
  | "golden_premium"
  | "mint_fresh_new"
  | "chocolate_brown"
  | "indigo_modern_new"
  | "coral_creative"
  | "slate_gray"
  | "elegant_black"
  | "violet_gradient"
  | "peacock_blue"
  | "warm_terra"
  | "sapphire_executive"
  | "canva_emerald_pro"
  | "canva_royal_purple"
  | "canva_orange_spark"
  | "canva_golden_executive"
  | "canva_blue_wave"
  | "canva_dark_yellow"
  | "canva_dark_navy"
  | "canva_crimson_pro"
  | "canva_azure_fresh"
  | "canva_forest_green"
  | "canva_midnight_black"
  | "canva_coral_modern"
  | "blue_wave_signature"
  | "dark_yellow_signature"
  | "navy_twocol_signature";

export type AutoSaveStatus = "idle" | "saving" | "saved" | "error";

export const DEFAULT_SECTION_ORDER = [
  "personalDetails",
  "aboutMe",
  "qualifications",
  "workExperience",
  "skills",
  "projects",
  "languages",
  "references",
];

export const EMPTY_PERSONAL_DETAILS: PersonalDetails = {
  name: "",
  cnic: "",
  dob: "",
  fatherName: "",
  religion: "",
  nationality: "",
  email: "",
  phone: "",
};

export const EMPTY_RESUME_DATA: ResumeData = {
  personalDetails: EMPTY_PERSONAL_DETAILS,
  profilePictureUrl: "",
  aboutMe: "",
  qualifications: [],
  workExperience: [],
  skills: [],
  projects: [],
  languages: [],
  references: [],
  sectionOrder: DEFAULT_SECTION_ORDER,
};
