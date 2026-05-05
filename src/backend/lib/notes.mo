import Array "mo:core/Array";
import Int "mo:core/Int";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Types "../types/notes";
import Common "../types/common";

module {
  // Helper: convert internal Note to public NotePublic
  func toPublic(
    note : Types.Note,
    shareTokens : Map.Map<Common.ShareToken, Common.NoteId>
  ) : Types.NotePublic {
    // Find the share token for this note, if any
    let token = shareTokens.entries().find(func(entry) {
      let (_, nid) = entry;
      nid == note.id
    });
    let shareToken : ?Common.ShareToken = switch (token) {
      case (?(tok, _)) { ?tok };
      case null { null };
    };
    {
      id = note.id;
      title = note.title;
      content = note.content;
      tags = note.tags;
      isPinned = note.isPinned;
      isFavorite = note.isFavorite;
      createdAt = note.createdAt;
      updatedAt = note.updatedAt;
      versions = note.versions;
      shareToken;
    };
  };

  // Returns all notes as public records
  public func listNotes(
    notes : List.List<Types.Note>,
    shareTokens : Map.Map<Common.ShareToken, Common.NoteId>
  ) : [Types.NotePublic] {
    notes.map<Types.Note, Types.NotePublic>(func(n) { toPublic(n, shareTokens) }).toArray()
  };

  // Returns a single note by id
  public func getNote(
    notes : List.List<Types.Note>,
    shareTokens : Map.Map<Common.ShareToken, Common.NoteId>,
    id : Common.NoteId
  ) : ?Types.NotePublic {
    switch (notes.find(func(n) { n.id == id })) {
      case (?note) { ?toPublic(note, shareTokens) };
      case null { null };
    };
  };

  // Creates a new note, returns the new note's id
  public func addNote(
    notes : List.List<Types.Note>,
    nextId : Nat,
    title : Text,
    content : Text,
    tags : [Text]
  ) : Common.NoteId {
    let now = Time.now();
    let note : Types.Note = {
      id = nextId;
      var title;
      var content;
      var tags;
      var isPinned = false;
      var isFavorite = false;
      var createdAt = now;
      var updatedAt = now;
      var versions = [];
    };
    notes.add(note);
    nextId;
  };

  // Updates note content/title/tags — saves old version to history
  public func editNote(
    notes : List.List<Types.Note>,
    id : Common.NoteId,
    title : Text,
    content : Text,
    tags : [Text]
  ) : Bool {
    switch (notes.find(func(n) { n.id == id })) {
      case null { false };
      case (?note) {
        // Append current content to version history
        let version : Types.NoteVersion = {
          content = note.content;
          savedAt = note.updatedAt;
        };
        note.versions := note.versions.concat<Types.NoteVersion>([version]);
        note.title := title;
        note.content := content;
        note.tags := tags;
        note.updatedAt := Time.now();
        true;
      };
    };
  };

  // Deletes a note, returns true if found and removed
  public func deleteNote(
    notes : List.List<Types.Note>,
    shareTokens : Map.Map<Common.ShareToken, Common.NoteId>,
    id : Common.NoteId
  ) : Bool {
    let before = notes.size();
    // Remove any share token for this note
    let tokenEntry = shareTokens.entries().find(func(entry) {
      let (_, nid) = entry;
      nid == id
    });
    switch (tokenEntry) {
      case (?(tok, _)) { shareTokens.remove(tok) };
      case null {};
    };
    // Filter out the note
    let remaining = notes.filter(func(n) { n.id != id });
    notes.clear();
    notes.append(remaining);
    notes.size() < before;
  };

  // Renames a note title
  public func renameNote(
    notes : List.List<Types.Note>,
    id : Common.NoteId,
    newTitle : Text
  ) : Bool {
    switch (notes.find(func(n) { n.id == id })) {
      case null { false };
      case (?note) {
        note.title := newTitle;
        note.updatedAt := Time.now();
        true;
      };
    };
  };

  // Toggles pin on a note
  public func togglePin(
    notes : List.List<Types.Note>,
    id : Common.NoteId
  ) : Bool {
    switch (notes.find(func(n) { n.id == id })) {
      case null { false };
      case (?note) {
        note.isPinned := not note.isPinned;
        true;
      };
    };
  };

  // Toggles favorite on a note
  public func toggleNoteFavorite(
    notes : List.List<Types.Note>,
    id : Common.NoteId
  ) : Bool {
    switch (notes.find(func(n) { n.id == id })) {
      case null { false };
      case (?note) {
        note.isFavorite := not note.isFavorite;
        true;
      };
    };
  };

  // Restores a note to a specific version index
  public func restoreNoteVersion(
    notes : List.List<Types.Note>,
    id : Common.NoteId,
    versionIndex : Nat
  ) : Bool {
    switch (notes.find(func(n) { n.id == id })) {
      case null { false };
      case (?note) {
        if (versionIndex >= note.versions.size()) {
          false;
        } else {
          let target = note.versions[versionIndex];
          // Save current state as a new version before restoring
          let current : Types.NoteVersion = {
            content = note.content;
            savedAt = note.updatedAt;
          };
          note.versions := note.versions.concat<Types.NoteVersion>([current]);
          note.content := target.content;
          note.updatedAt := Time.now();
          true;
        };
      };
    };
  };

  // Generates a share token and maps it to the note
  public func shareNote(
    notes : List.List<Types.Note>,
    shareTokens : Map.Map<Common.ShareToken, Common.NoteId>,
    id : Common.NoteId
  ) : ?Common.ShareToken {
    switch (notes.find(func(n) { n.id == id })) {
      case null { null };
      case (?_note) {
        // Remove any existing token for this note
        let existing = shareTokens.entries().find(func(entry) {
          let (_, nid) = entry;
          nid == id
        });
        switch (existing) {
          case (?(tok, _)) { shareTokens.remove(tok) };
          case null {};
        };
        let token = "note-" # id.toText() # "-" # Time.now().toText();
        shareTokens.add(token, id);
        ?token;
      };
    };
  };

  // Revokes the share token for a note
  public func revokeNoteShare(
    notes : List.List<Types.Note>,
    shareTokens : Map.Map<Common.ShareToken, Common.NoteId>,
    id : Common.NoteId
  ) : Bool {
    switch (notes.find(func(n) { n.id == id })) {
      case null { false };
      case (?_) {
        let existing = shareTokens.entries().find(func(entry) {
          let (_, nid) = entry;
          nid == id
        });
        switch (existing) {
          case (?(tok, _)) {
            shareTokens.remove(tok);
            true;
          };
          case null { false };
        };
      };
    };
  };

  // Looks up a note by share token (read-only, no auth)
  public func getNoteByToken(
    notes : List.List<Types.Note>,
    shareTokens : Map.Map<Common.ShareToken, Common.NoteId>,
    token : Common.ShareToken
  ) : ?Types.NotePublic {
    switch (shareTokens.get(token)) {
      case null { null };
      case (?nid) { getNote(notes, shareTokens, nid) };
    };
  };

  // Checks for duplicate note title
  public func isDuplicateNoteTitle(
    notes : List.List<Types.Note>,
    title : Text
  ) : Bool {
    notes.any(func(n) { n.title == title });
  };
};
