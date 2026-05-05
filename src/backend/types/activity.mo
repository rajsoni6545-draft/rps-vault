import Common "common";

module {
  public type ActionKind = {
    #addNote;
    #editNote;
    #deleteNote;
    #renameNote;
    #uploadFile;
    #deleteFile;
    #renameFile;
    #compressFile;
    #shareNote;
    #shareFile;
    #revokeShare;
    #restoreNote;
  };

  public type ActivityEntry = {
    id : Common.ActivityId;
    action : ActionKind;
    targetName : Text;
    timestamp : Common.Timestamp;
  };
};
