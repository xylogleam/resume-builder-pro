import Common "common";

module {
  public type ResumeId = Common.ResumeId;
  public type Timestamp = Common.Timestamp;

  public type PersonalDetails = {
    name : Text;
    cnic : Text;
    dob : Text;
    fatherName : Text;
    religion : Text;
    nationality : Text;
    email : Text;
    phone : Text;
  };

  public type Qualification = {
    degree : Text;
    institution : Text;
    year : Text;
    grade : Text;
  };

  public type WorkExperience = {
    title : Text;
    company : Text;
    startDate : Text;
    endDate : Text;
    description : Text;
  };

  public type Skill = {
    name : Text;
    level : Text;
  };

  public type Project = {
    name : Text;
    description : Text;
    technologies : Text;
    link : Text;
  };

  public type ResumeData = {
    personalDetails : PersonalDetails;
    profilePictureUrl : Text;
    qualifications : [Qualification];
    workExperience : [WorkExperience];
    skills : [Skill];
    projects : [Project];
    sectionOrder : [Text];
  };

  public type Resume = {
    id : ResumeId;
    title : Text;
    template : Text;
    data : ResumeData;
    createdAt : Timestamp;
    lastModified : Timestamp;
  };

  public type ResumeSummary = {
    id : ResumeId;
    title : Text;
    template : Text;
    lastModified : Timestamp;
  };

  public type SaveResumeRequest = {
    id : ResumeId;
    title : Text;
    template : Text;
    data : ResumeData;
  };
};
