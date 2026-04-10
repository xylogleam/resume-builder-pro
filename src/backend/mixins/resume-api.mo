import Types "../types/resume";
import ResumeLib "../lib/resume";

mixin (resumeStore : ResumeLib.ResumeStore) {

  public func saveResume(req : Types.SaveResumeRequest) : async () {
    ResumeLib.saveResume(resumeStore, req);
  };

  public query func getResume(id : Types.ResumeId) : async ?Types.Resume {
    ResumeLib.getResume(resumeStore, id);
  };

  public query func listResumes() : async [Types.ResumeSummary] {
    ResumeLib.listResumes(resumeStore);
  };

  public func deleteResume(id : Types.ResumeId) : async Bool {
    ResumeLib.deleteResume(resumeStore, id);
  };

};
