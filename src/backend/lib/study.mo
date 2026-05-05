import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/study";

module {
  // ---- Helpers: convert internal -> public ----

  func sessionToPublic(s : Types.StudySessionInternal) : Types.StudySession {
    {
      id = s.id;
      title = s.title;
      description = s.description;
      scheduledAt = s.scheduledAt;
      durationMinutes = s.durationMinutes;
      isCompleted = s.isCompleted;
      createdAt = s.createdAt;
    };
  };

  func taskToPublic(t : Types.TaskInternal) : Types.Task {
    {
      id = t.id;
      title = t.title;
      description = t.description;
      dueDate = t.dueDate;
      priority = t.priority;
      isCompleted = t.isCompleted;
      createdAt = t.createdAt;
    };
  };

  func bookmarkToPublic(b : Types.BookmarkInternal) : Types.Bookmark {
    {
      id = b.id;
      targetId = b.targetId;
      targetType = b.targetType;
      bookmarkLabel = b.bookmarkLabel;
      createdAt = b.createdAt;
    };
  };

  // ---- Study Sessions ----

  public func getStudySessions(
    sessions : List.List<Types.StudySessionInternal>
  ) : [Types.StudySession] {
    sessions.map<Types.StudySessionInternal, Types.StudySession>(
      func(s) { sessionToPublic(s) }
    ).toArray()
  };

  public func addStudySession(
    sessions : List.List<Types.StudySessionInternal>,
    nextId : Nat,
    title : Text,
    description : Text,
    scheduledAt : Nat,
    durationMinutes : Nat
  ) : Types.StudySession {
    let now = Time.now().toNat();
    let s : Types.StudySessionInternal = {
      id = nextId;
      var title;
      var description;
      var scheduledAt;
      var durationMinutes;
      var isCompleted = false;
      createdAt = now;
    };
    sessions.add(s);
    sessionToPublic(s);
  };

  public func updateStudySession(
    sessions : List.List<Types.StudySessionInternal>,
    id : Nat,
    title : Text,
    description : Text,
    scheduledAt : Nat,
    durationMinutes : Nat,
    isCompleted : Bool
  ) : ?Types.StudySession {
    switch (sessions.find(func(s) { s.id == id })) {
      case null { null };
      case (?s) {
        s.title := title;
        s.description := description;
        s.scheduledAt := scheduledAt;
        s.durationMinutes := durationMinutes;
        s.isCompleted := isCompleted;
        ?sessionToPublic(s);
      };
    };
  };

  public func deleteStudySession(
    sessions : List.List<Types.StudySessionInternal>,
    id : Nat
  ) : Bool {
    let before = sessions.size();
    let remaining = sessions.filter(func(s) { s.id != id });
    sessions.clear();
    sessions.append(remaining);
    sessions.size() < before;
  };

  public func markSessionComplete(
    sessions : List.List<Types.StudySessionInternal>,
    id : Nat
  ) : ?Types.StudySession {
    switch (sessions.find(func(s) { s.id == id })) {
      case null { null };
      case (?s) {
        s.isCompleted := true;
        ?sessionToPublic(s);
      };
    };
  };

  // ---- Tasks ----

  public func getTasks(
    tasks : List.List<Types.TaskInternal>
  ) : [Types.Task] {
    tasks.map<Types.TaskInternal, Types.Task>(
      func(t) { taskToPublic(t) }
    ).toArray()
  };

  public func addTask(
    tasks : List.List<Types.TaskInternal>,
    nextId : Nat,
    title : Text,
    description : Text,
    dueDate : Nat,
    priority : Text
  ) : Types.Task {
    let now = Time.now().toNat();
    let t : Types.TaskInternal = {
      id = nextId;
      var title;
      var description;
      var dueDate;
      var priority;
      var isCompleted = false;
      createdAt = now;
    };
    tasks.add(t);
    taskToPublic(t);
  };

  public func updateTask(
    tasks : List.List<Types.TaskInternal>,
    id : Nat,
    title : Text,
    description : Text,
    dueDate : Nat,
    priority : Text,
    isCompleted : Bool
  ) : ?Types.Task {
    switch (tasks.find(func(t) { t.id == id })) {
      case null { null };
      case (?t) {
        t.title := title;
        t.description := description;
        t.dueDate := dueDate;
        t.priority := priority;
        t.isCompleted := isCompleted;
        ?taskToPublic(t);
      };
    };
  };

  public func deleteTask(
    tasks : List.List<Types.TaskInternal>,
    id : Nat
  ) : Bool {
    let before = tasks.size();
    let remaining = tasks.filter(func(t) { t.id != id });
    tasks.clear();
    tasks.append(remaining);
    tasks.size() < before;
  };

  public func toggleTaskComplete(
    tasks : List.List<Types.TaskInternal>,
    id : Nat
  ) : ?Types.Task {
    switch (tasks.find(func(t) { t.id == id })) {
      case null { null };
      case (?t) {
        t.isCompleted := not t.isCompleted;
        ?taskToPublic(t);
      };
    };
  };

  // ---- Bookmarks ----

  public func getBookmarks(
    bookmarks : List.List<Types.BookmarkInternal>
  ) : [Types.Bookmark] {
    bookmarks.map<Types.BookmarkInternal, Types.Bookmark>(
      func(b) { bookmarkToPublic(b) }
    ).toArray()
  };

  public func addBookmark(
    bookmarks : List.List<Types.BookmarkInternal>,
    nextId : Nat,
    targetId : Nat,
    targetType : Text,
    bookmarkLabel : Text
  ) : Types.Bookmark {
    let now = Time.now().toNat();
    let b : Types.BookmarkInternal = {
      id = nextId;
      targetId;
      targetType;
      var bookmarkLabel = bookmarkLabel;
      createdAt = now;
    };
    bookmarks.add(b);
    bookmarkToPublic(b);
  };

  public func removeBookmark(
    bookmarks : List.List<Types.BookmarkInternal>,
    id : Nat
  ) : Bool {
    let before = bookmarks.size();
    let remaining = bookmarks.filter(func(b) { b.id != id });
    bookmarks.clear();
    bookmarks.append(remaining);
    bookmarks.size() < before;
  };

  public func isBookmarked(
    bookmarks : List.List<Types.BookmarkInternal>,
    targetId : Nat,
    targetType : Text
  ) : Bool {
    bookmarks.any(func(b) { b.targetId == targetId and b.targetType == targetType });
  };
};
