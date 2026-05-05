import List "mo:core/List";
import Map "mo:core/Map";
import NoteTypes "../types/notes";
import ActivityTypes "../types/activity";
import Common "../types/common";
import NotesLib "../lib/notes";
import ActivityLib "../lib/activity";

mixin (
  notes : List.List<NoteTypes.Note>,
  noteShareTokens : Map.Map<Common.ShareToken, Common.NoteId>,
  activityFeed : List.List<ActivityTypes.ActivityEntry>,
  noteCounters : List.List<Nat>
) {
  // noteCounters[0] = nextNoteId, noteCounters[1] = nextActivityId (shared with files)
  // We use a List<Nat> as mutable counter holders

  func nextNoteId() : Nat { noteCounters.at(0) };
  func bumpNoteId() { noteCounters.put(0, nextNoteId() + 1) };
  func nextActivityId() : Nat { noteCounters.at(1) };
  func bumpActivityId() { noteCounters.put(1, nextActivityId() + 1) };

  // --- Notes CRUD ---

  public query func listNotes() : async [NoteTypes.NotePublic] {
    NotesLib.listNotes(notes, noteShareTokens);
  };

  public query func getNote(id : Common.NoteId) : async ?NoteTypes.NotePublic {
    NotesLib.getNote(notes, noteShareTokens, id);
  };

  public func addNote(title : Text, content : Text, tags : [Text]) : async Common.NoteId {
    let id = NotesLib.addNote(notes, nextNoteId(), title, content, tags);
    bumpNoteId();
    ActivityLib.logActivity(activityFeed, nextActivityId(), #addNote, title);
    bumpActivityId();
    id;
  };

  public func editNote(id : Common.NoteId, title : Text, content : Text, tags : [Text]) : async Bool {
    let ok = NotesLib.editNote(notes, id, title, content, tags);
    if (ok) {
      ActivityLib.logActivity(activityFeed, nextActivityId(), #editNote, title);
      bumpActivityId();
    };
    ok;
  };

  public func deleteNote(id : Common.NoteId) : async Bool {
    let titleOpt = switch (NotesLib.getNote(notes, noteShareTokens, id)) {
      case (?n) { n.title };
      case null { "" };
    };
    let ok = NotesLib.deleteNote(notes, noteShareTokens, id);
    if (ok) {
      ActivityLib.logActivity(activityFeed, nextActivityId(), #deleteNote, titleOpt);
      bumpActivityId();
    };
    ok;
  };

  public func renameNote(id : Common.NoteId, newTitle : Text) : async Bool {
    let ok = NotesLib.renameNote(notes, id, newTitle);
    if (ok) {
      ActivityLib.logActivity(activityFeed, nextActivityId(), #renameNote, newTitle);
      bumpActivityId();
    };
    ok;
  };

  public func toggleNotePin(id : Common.NoteId) : async Bool {
    NotesLib.togglePin(notes, id);
  };

  public func toggleNoteFavorite(id : Common.NoteId) : async Bool {
    NotesLib.toggleNoteFavorite(notes, id);
  };

  // --- Version history ---

  public func restoreNoteVersion(id : Common.NoteId, versionIndex : Nat) : async Bool {
    let ok = NotesLib.restoreNoteVersion(notes, id, versionIndex);
    if (ok) {
      let name = switch (NotesLib.getNote(notes, noteShareTokens, id)) {
        case (?n) { n.title };
        case null { "" };
      };
      ActivityLib.logActivity(activityFeed, nextActivityId(), #restoreNote, name);
      bumpActivityId();
    };
    ok;
  };

  // --- Sharing ---

  public func shareNote(id : Common.NoteId) : async ?Common.ShareToken {
    let result = NotesLib.shareNote(notes, noteShareTokens, id);
    switch (result) {
      case (?tok) {
        let name = switch (NotesLib.getNote(notes, noteShareTokens, id)) {
          case (?n) { n.title };
          case null { "" };
        };
        ActivityLib.logActivity(activityFeed, nextActivityId(), #shareNote, name);
        bumpActivityId();
        ignore tok;
      };
      case null {};
    };
    result;
  };

  public func revokeNoteShare(id : Common.NoteId) : async Bool {
    let ok = NotesLib.revokeNoteShare(notes, noteShareTokens, id);
    if (ok) {
      let name = switch (NotesLib.getNote(notes, noteShareTokens, id)) {
        case (?n) { n.title };
        case null { "" };
      };
      ActivityLib.logActivity(activityFeed, nextActivityId(), #revokeShare, name);
      bumpActivityId();
    };
    ok;
  };

  public query func getNoteByToken(token : Common.ShareToken) : async ?NoteTypes.NotePublic {
    NotesLib.getNoteByToken(notes, noteShareTokens, token);
  };

  // --- Utilities ---

  public query func isDuplicateNoteTitle(title : Text) : async Bool {
    NotesLib.isDuplicateNoteTitle(notes, title);
  };
};
