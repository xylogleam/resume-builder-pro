import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SaveResumeRequest {
    id: ResumeId;
    title: string;
    data: ResumeData;
    template: string;
}
export type Timestamp = bigint;
export interface Skill {
    name: string;
    level: string;
}
export interface WorkExperience {
    title: string;
    endDate: string;
    description: string;
    company: string;
    startDate: string;
}
export interface Qualification {
    institution: string;
    year: string;
    degree: string;
    grade: string;
}
export interface ResumeSummary {
    id: ResumeId;
    title: string;
    lastModified: Timestamp;
    template: string;
}
export interface Resume {
    id: ResumeId;
    title: string;
    data: ResumeData;
    createdAt: Timestamp;
    lastModified: Timestamp;
    template: string;
}
export interface ResumeData {
    projects: Array<Project>;
    workExperience: Array<WorkExperience>;
    qualifications: Array<Qualification>;
    sectionOrder: Array<string>;
    profilePictureUrl: string;
    personalDetails: PersonalDetails;
    skills: Array<Skill>;
}
export interface Project {
    link: string;
    name: string;
    description: string;
    technologies: string;
}
export interface PersonalDetails {
    dob: string;
    cnic: string;
    name: string;
    nationality: string;
    email: string;
    fatherName: string;
    phone: string;
    religion: string;
}
export type ResumeId = string;
export interface backendInterface {
    deleteResume(id: ResumeId): Promise<boolean>;
    getResume(id: ResumeId): Promise<Resume | null>;
    listResumes(): Promise<Array<ResumeSummary>>;
    saveResume(req: SaveResumeRequest): Promise<void>;
}
