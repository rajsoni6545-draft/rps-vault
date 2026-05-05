import Common "common";

module {
  // A single chat message in the global room
  public type ChatMessage = {
    id : Nat;
    senderName : Text;
    content : Text;
    timestamp : Common.Timestamp;
    isBlocked : Bool;
    // Edit support
    isEdited : Bool;
    editedAt : ?Common.Timestamp;
    // Soft delete
    isDeleted : Bool;
    // Reply support
    replyToId : ?Nat;
    replyToContent : ?Text;
    replyToSender : ?Text;
    // Forward support
    isForwarded : Bool;
    // Pin support
    isPinned : Bool;
    // Message type: "text" | "file" | "image"
    messageType : Text;
    // File sharing fields
    fileName : ?Text;
    fileUrl : ?Text;
    fileSize : ?Nat;
    fileType : ?Text;
    // Delivery tracking
    deliveredTo : [Text];
  };

  // Tracks per-user violation and ban state
  public type UserBanRecord = {
    senderName : Text;
    var violationCount : Nat;
    var isBanned : Bool;
    var banExpiresAt : Common.Timestamp;
  };

  // Typing indicator record
  public type TypingRecord = {
    senderName : Text;
    var lastTypingAt : Common.Timestamp;
  };

  // Online presence record
  public type PresenceRecord = {
    senderName : Text;
    var lastSeenAt : Common.Timestamp;
  };

  // Read receipt record
  public type ReadReceipt = {
    messageId : Nat;
    senderName : Text;
    readAt : Common.Timestamp;
  };
};
