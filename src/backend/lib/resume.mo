import Map "mo:core/Map";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Types "../types/resume";

module {
  public type ResumeStore = Map.Map<Types.ResumeId, Types.Resume>;

  public func saveResume(store : ResumeStore, req : Types.SaveResumeRequest) : () {
    let now = Time.now();
    let existing = store.get(req.id);
    let createdAt : Types.Timestamp = switch (existing) {
      case (?r) r.createdAt;
      case null now;
    };
    let resume : Types.Resume = {
      id = req.id;
      title = req.title;
      template = req.template;
      data = req.data;
      createdAt = createdAt;
      lastModified = now;
    };
    store.add(req.id, resume);
  };

  public func getResume(store : ResumeStore, id : Types.ResumeId) : ?Types.Resume {
    store.get(id);
  };

  public func listResumes(store : ResumeStore) : [Types.ResumeSummary] {
    let summaries = store.values().map(
      func(r : Types.Resume) : Types.ResumeSummary {
        {
          id = r.id;
          title = r.title;
          template = r.template;
          lastModified = r.lastModified;
        }
      }
    );
    summaries.toArray();
  };

  public func deleteResume(store : ResumeStore, id : Types.ResumeId) : Bool {
    let existed = store.containsKey(id);
    if (existed) {
      store.remove(id);
    };
    existed;
  };
};
