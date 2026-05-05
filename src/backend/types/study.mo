module {
  // A scheduled study session in the planner
  public type StudySession = {
    id : Nat;
    title : Text;
    description : Text;
    scheduledAt : Nat;
    durationMinutes : Nat;
    isCompleted : Bool;
    createdAt : Nat;
  };

  // Internal mutable version
  public type StudySessionInternal = {
    id : Nat;
    var title : Text;
    var description : Text;
    var scheduledAt : Nat;
    var durationMinutes : Nat;
    var isCompleted : Bool;
    createdAt : Nat;
  };

  // A task in the task manager
  public type Task = {
    id : Nat;
    title : Text;
    description : Text;
    dueDate : Nat;
    priority : Text;
    isCompleted : Bool;
    createdAt : Nat;
  };

  // Internal mutable version
  public type TaskInternal = {
    id : Nat;
    var title : Text;
    var description : Text;
    var dueDate : Nat;
    var priority : Text;
    var isCompleted : Bool;
    createdAt : Nat;
  };

  // A bookmark pointing to a note or file
  public type Bookmark = {
    id : Nat;
    targetId : Nat;
    targetType : Text;
    bookmarkLabel : Text;
    createdAt : Nat;
  };

  // Internal mutable version
  public type BookmarkInternal = {
    id : Nat;
    targetId : Nat;
    targetType : Text;
    var bookmarkLabel : Text;
    createdAt : Nat;
  };
};
