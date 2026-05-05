import Common "common";

module {
  public type NoteVersion = {
    content : Text;
    savedAt : Common.Timestamp;
  };

  // Internal type — history is a mutable list (not shareable)
  // We store versions as an array in the public-facing type
  public type Note = {
    id : Common.NoteId;
    var title : Text;
    var content : Text;
    var tags : [Text];
    var isPinned : Bool;
    var isFavorite : Bool;
    var createdAt : Common.Timestamp;
    var updatedAt : Common.Timestamp;
    var versions : [NoteVersion];
  };

  // Shared (serializable) version returned by the API
  public type NotePublic = {
    id : Common.NoteId;
    title : Text;
    content : Text;
    tags : [Text];
    isPinned : Bool;
    isFavorite : Bool;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
    versions : [NoteVersion];
    shareToken : ?Common.ShareToken;
  };
};
