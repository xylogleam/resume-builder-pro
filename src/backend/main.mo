import Map "mo:core/Map";
import Types "types/resume";
import ResumeLib "lib/resume";
import ResumeApi "mixins/resume-api";

actor {
  let resumeStore : ResumeLib.ResumeStore = Map.empty<Types.ResumeId, Types.Resume>();

  include ResumeApi(resumeStore);
};
