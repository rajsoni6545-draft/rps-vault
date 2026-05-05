import List "mo:core/List";
import Array "mo:core/Array";
import Order "mo:core/Order";
import NoteTypes "../types/notes";
import StudyTypes "../types/study";
import StudyLib "../lib/study";

mixin (
  studySessions : List.List<StudyTypes.StudySessionInternal>,
  tasks : List.List<StudyTypes.TaskInternal>,
  bookmarks : List.List<StudyTypes.BookmarkInternal>,
  studyCounters : List.List<Nat>,
  notes : List.List<NoteTypes.Note>
) {
  // studyCounters[0] = nextSessionId, [1] = nextTaskId, [2] = nextBookmarkId
  func nextSessionId() : Nat { studyCounters.at(0) };
  func bumpSessionId() { studyCounters.put(0, nextSessionId() + 1) };
  func nextTaskId() : Nat { studyCounters.at(1) };
  func bumpTaskId() { studyCounters.put(1, nextTaskId() + 1) };
  func nextBookmarkId() : Nat { studyCounters.at(2) };
  func bumpBookmarkId() { studyCounters.put(2, nextBookmarkId() + 1) };

  // ---- Study Planner ----

  public query func getStudySessions() : async [StudyTypes.StudySession] {
    StudyLib.getStudySessions(studySessions);
  };

  public func addStudySession(
    title : Text,
    description : Text,
    scheduledAt : Nat,
    durationMinutes : Nat
  ) : async StudyTypes.StudySession {
    let s = StudyLib.addStudySession(studySessions, nextSessionId(), title, description, scheduledAt, durationMinutes);
    bumpSessionId();
    s;
  };

  public func updateStudySession(
    id : Nat,
    title : Text,
    description : Text,
    scheduledAt : Nat,
    durationMinutes : Nat,
    isCompleted : Bool
  ) : async { #ok : StudyTypes.StudySession; #err : Text } {
    switch (StudyLib.updateStudySession(studySessions, id, title, description, scheduledAt, durationMinutes, isCompleted)) {
      case (?s) { #ok(s) };
      case null { #err("Study session not found.") };
    };
  };

  public func deleteStudySession(id : Nat) : async Bool {
    StudyLib.deleteStudySession(studySessions, id);
  };

  public func markSessionComplete(id : Nat) : async { #ok : StudyTypes.StudySession; #err : Text } {
    switch (StudyLib.markSessionComplete(studySessions, id)) {
      case (?s) { #ok(s) };
      case null { #err("Study session not found.") };
    };
  };

  // ---- Task Manager ----

  public query func getTasks() : async [StudyTypes.Task] {
    StudyLib.getTasks(tasks);
  };

  public func addTask(
    title : Text,
    description : Text,
    dueDate : Nat,
    priority : Text
  ) : async StudyTypes.Task {
    let t = StudyLib.addTask(tasks, nextTaskId(), title, description, dueDate, priority);
    bumpTaskId();
    t;
  };

  public func updateTask(
    id : Nat,
    title : Text,
    description : Text,
    dueDate : Nat,
    priority : Text,
    isCompleted : Bool
  ) : async { #ok : StudyTypes.Task; #err : Text } {
    switch (StudyLib.updateTask(tasks, id, title, description, dueDate, priority, isCompleted)) {
      case (?t) { #ok(t) };
      case null { #err("Task not found.") };
    };
  };

  public func deleteTask(id : Nat) : async Bool {
    StudyLib.deleteTask(tasks, id);
  };

  public func toggleTaskComplete(id : Nat) : async { #ok : StudyTypes.Task; #err : Text } {
    switch (StudyLib.toggleTaskComplete(tasks, id)) {
      case (?t) { #ok(t) };
      case null { #err("Task not found.") };
    };
  };

  // ---- Bookmarks ----

  public query func getBookmarks() : async [StudyTypes.Bookmark] {
    StudyLib.getBookmarks(bookmarks);
  };

  public func addBookmark(targetId : Nat, targetType : Text, bookmarkLabel : Text) : async StudyTypes.Bookmark {
    let b = StudyLib.addBookmark(bookmarks, nextBookmarkId(), targetId, targetType, bookmarkLabel);
    bumpBookmarkId();
    b;
  };

  public func removeBookmark(id : Nat) : async Bool {
    StudyLib.removeBookmark(bookmarks, id);
  };

  public query func isBookmarked(targetId : Nat, targetType : Text) : async Bool {
    StudyLib.isBookmarked(bookmarks, targetId, targetType);
  };

  // Toggle bookmark: adds if not present, removes if already bookmarked.
  // Returns true if now bookmarked, false if removed.
  public func toggleBookmark(targetId : Nat, targetType : Text, bookmarkLabel : Text) : async Bool {
    if (StudyLib.isBookmarked(bookmarks, targetId, targetType)) {
      // Find the bookmark id and remove it
      switch (bookmarks.find(func(b) { b.targetId == targetId and b.targetType == targetType })) {
        case (?b) {
          ignore StudyLib.removeBookmark(bookmarks, b.id);
        };
        case null {};
      };
      false;
    } else {
      ignore StudyLib.addBookmark(bookmarks, nextBookmarkId(), targetId, targetType, bookmarkLabel);
      bumpBookmarkId();
      true;
    };
  };

  // Returns the N most recently updated notes for Quick Revision fallback.
  // Sorted by updatedAt descending. limit = 0 returns all notes.
  public query func getRecentNotes(limit : Nat) : async [NoteTypes.NotePublic] {
    let sorted = notes.sort(func(a : NoteTypes.Note, b : NoteTypes.Note) : Order.Order {
      if (a.updatedAt > b.updatedAt) { #less }
      else if (a.updatedAt < b.updatedAt) { #greater }
      else { #equal }
    });
    let total = sorted.size();
    let cap : Nat = if (limit == 0 or limit > total) { total } else { limit };
    sorted.sliceToArray<NoteTypes.Note>(0, (cap : Int)).map<NoteTypes.Note, NoteTypes.NotePublic>(
      func(n : NoteTypes.Note) : NoteTypes.NotePublic {
        {
          id = n.id;
          title = n.title;
          content = n.content;
          tags = n.tags;
          isPinned = n.isPinned;
          isFavorite = n.isFavorite;
          createdAt = n.createdAt;
          updatedAt = n.updatedAt;
          versions = n.versions;
          shareToken = null;
        };
      }
    );
  };
};
