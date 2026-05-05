import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/chat";

module {
  // Ban duration in minutes -> nanoseconds (Int)
  func minutesToNanos(minutes : Nat) : Int {
    minutes.toInt() * 60 * 1_000_000_000;
  };

  // Typing auto-expire threshold: 10 seconds in nanoseconds
  let TYPING_EXPIRE_NANOS : Int = 10_000_000_000;
  // Presence auto-expire threshold: 30 seconds in nanoseconds (online window)
  let PRESENCE_EXPIRE_NANOS : Int = 30_000_000_000;
  // Max messages to keep (FIFO)
  let MAX_MESSAGES : Nat = 500;

  // --- Message helpers ---

  // Build a base text message
  func buildMessage(
    nextId : Nat,
    senderName : Text,
    content : Text,
    replyToId : ?Nat,
    replyToContent : ?Text,
    replyToSender : ?Text,
    isForwarded : Bool,
    messageType : Text,
    fileName : ?Text,
    fileUrl : ?Text,
    fileSize : ?Nat,
    fileType : ?Text
  ) : Types.ChatMessage {
    {
      id = nextId;
      senderName;
      content;
      timestamp = Time.now();
      isBlocked = false;
      isEdited = false;
      editedAt = null;
      isDeleted = false;
      replyToId;
      replyToContent;
      replyToSender;
      isForwarded;
      isPinned = false;
      messageType;
      fileName;
      fileUrl;
      fileSize;
      fileType;
      deliveredTo = [];
    };
  };

  // Enforce MAX_MESSAGES FIFO: drop oldest (front) messages when limit exceeded
  func enforceLimit(messages : List.List<Types.ChatMessage>) {
    let total = messages.size();
    if (total > MAX_MESSAGES) {
      let excess : Int = total.toInt() - MAX_MESSAGES.toInt();
      // Snapshot the newest MAX_MESSAGES messages, then rebuild
      let arr = messages.sliceToArray(excess, total.toInt());
      messages.clear();
      for (m in arr.values()) {
        messages.add(m);
      };
    };
  };

  // Returns messages, newest-last, up to limit
  public func getMessages(
    messages : List.List<Types.ChatMessage>,
    limit : Nat
  ) : [Types.ChatMessage] {
    let total = messages.size();
    if (total == 0) { return [] };
    let start : Int = if (total.toInt() > limit.toInt()) { total.toInt() - limit.toInt() } else { 0 };
    messages.sliceToArray(start, total.toInt());
  };

  // Returns total message count
  public func getMessageCount(
    messages : List.List<Types.ChatMessage>
  ) : Nat {
    messages.size();
  };

  // Adds a new text message with optional reply
  public func addMessage(
    messages : List.List<Types.ChatMessage>,
    nextId : Nat,
    senderName : Text,
    content : Text,
    replyToId : ?Nat
  ) : Types.ChatMessage {
    // Resolve reply snapshot
    let (replyContent, replySender) : (?Text, ?Text) = switch (replyToId) {
      case null { (null, null) };
      case (?rid) {
        switch (messages.find(func(m : Types.ChatMessage) : Bool = m.id == rid)) {
          case null { (null, null) };
          case (?orig) { (?orig.content, ?orig.senderName) };
        };
      };
    };
    let msg = buildMessage(
      nextId, senderName, content,
      replyToId, replyContent, replySender,
      false, "text", null, null, null, null
    );
    messages.add(msg);
    enforceLimit(messages);
    msg;
  };

  // Edits a message; verifies ownership
  public func editMessage(
    messages : List.List<Types.ChatMessage>,
    messageId : Nat,
    senderName : Text,
    newContent : Text
  ) : { #ok; #err : Text } {
    switch (messages.findIndex(func(m : Types.ChatMessage) : Bool = m.id == messageId)) {
      case null { #err("Message not found.") };
      case (?idx) {
        let msg = messages.at(idx);
        if (msg.senderName != senderName) {
          return #err("You can only edit your own messages.");
        };
        if (msg.isDeleted) {
          return #err("Cannot edit a deleted message.");
        };
        messages.put(idx, { msg with
          content = newContent;
          isEdited = true;
          editedAt = ?Time.now();
        });
        #ok;
      };
    };
  };

  // Soft-deletes a message; verifies ownership
  public func deleteMessage(
    messages : List.List<Types.ChatMessage>,
    messageId : Nat,
    senderName : Text
  ) : { #ok; #err : Text } {
    switch (messages.findIndex(func(m : Types.ChatMessage) : Bool = m.id == messageId)) {
      case null { #err("Message not found.") };
      case (?idx) {
        let msg = messages.at(idx);
        if (msg.senderName != senderName) {
          return #err("You can only delete your own messages.");
        };
        messages.put(idx, { msg with isDeleted = true });
        #ok;
      };
    };
  };

  // Forwards a message (copies content, marks as forwarded)
  public func forwardMessage(
    messages : List.List<Types.ChatMessage>,
    nextId : Nat,
    originalMessageId : Nat,
    senderName : Text
  ) : { #ok : Types.ChatMessage; #err : Text } {
    switch (messages.find(func(m : Types.ChatMessage) : Bool = m.id == originalMessageId)) {
      case null { #err("Original message not found.") };
      case (?orig) {
        if (orig.isDeleted) {
          return #err("Cannot forward a deleted message.");
        };
        let msg = buildMessage(
          nextId, senderName, orig.content,
          null, null, null,
          true, orig.messageType,
          orig.fileName, orig.fileUrl, orig.fileSize, orig.fileType
        );
        messages.add(msg);
        enforceLimit(messages);
        #ok(msg);
      };
    };
  };

  // Pins a message
  public func pinMessage(
    messages : List.List<Types.ChatMessage>,
    messageId : Nat
  ) : { #ok; #err : Text } {
    switch (messages.findIndex(func(m : Types.ChatMessage) : Bool = m.id == messageId)) {
      case null { #err("Message not found.") };
      case (?idx) {
        let msg = messages.at(idx);
        messages.put(idx, { msg with isPinned = true });
        #ok;
      };
    };
  };

  // Unpins a message
  public func unpinMessage(
    messages : List.List<Types.ChatMessage>,
    messageId : Nat
  ) : { #ok; #err : Text } {
    switch (messages.findIndex(func(m : Types.ChatMessage) : Bool = m.id == messageId)) {
      case null { #err("Message not found.") };
      case (?idx) {
        let msg = messages.at(idx);
        messages.put(idx, { msg with isPinned = false });
        #ok;
      };
    };
  };

  // Returns all pinned messages
  public func getPinnedMessages(
    messages : List.List<Types.ChatMessage>
  ) : [Types.ChatMessage] {
    messages.filter(func(m : Types.ChatMessage) : Bool = m.isPinned and not m.isDeleted).toArray();
  };

  // Adds a file message
  public func addFileMessage(
    messages : List.List<Types.ChatMessage>,
    nextId : Nat,
    senderName : Text,
    fileName : Text,
    fileUrl : Text,
    fileSize : Nat,
    fileType : Text,
    replyToId : ?Nat
  ) : Types.ChatMessage {
    let (replyContent, replySender) : (?Text, ?Text) = switch (replyToId) {
      case null { (null, null) };
      case (?rid) {
        switch (messages.find(func(m : Types.ChatMessage) : Bool = m.id == rid)) {
          case null { (null, null) };
          case (?orig) { (?orig.content, ?orig.senderName) };
        };
      };
    };
    let msgType = if (
      fileType.startsWith(#text "image/")
    ) { "image" } else { "file" };
    let msg = buildMessage(
      nextId, senderName, fileName,
      replyToId, replyContent, replySender,
      false, msgType,
      ?fileName, ?fileUrl, ?fileSize, ?fileType
    );
    messages.add(msg);
    enforceLimit(messages);
    msg;
  };

  // Marks messages as delivered for a given user up to a message id
  public func markDelivered(
    messages : List.List<Types.ChatMessage>,
    senderName : Text,
    upToMessageId : Nat
  ) {
    messages.mapInPlace(func(m : Types.ChatMessage) : Types.ChatMessage {
      if (m.id <= upToMessageId) {
        let already = m.deliveredTo.find(func(n : Text) : Bool = n == senderName) != null;
        if (not already) {
          { m with deliveredTo = m.deliveredTo.concat([senderName]) }
        } else { m }
      } else { m }
    });
  };

  // --- Violation / ban ---

  func getOrCreateRecord(
    banRecords : Map.Map<Text, Types.UserBanRecord>,
    senderName : Text
  ) : Types.UserBanRecord {
    switch (banRecords.get(senderName)) {
      case (?rec) { rec };
      case null {
        let rec : Types.UserBanRecord = {
          senderName;
          var violationCount = 0;
          var isBanned = false;
          var banExpiresAt = 0;
        };
        banRecords.add(senderName, rec);
        rec;
      };
    };
  };

  public func reportViolation(
    banRecords : Map.Map<Text, Types.UserBanRecord>,
    senderName : Text
  ) : Nat {
    let rec = getOrCreateRecord(banRecords, senderName);
    rec.violationCount += 1;
    rec.violationCount;
  };

  public func getChatBanStatus(
    banRecords : Map.Map<Text, Types.UserBanRecord>,
    senderName : Text
  ) : { isBanned : Bool; banExpiresAt : Nat } {
    switch (banRecords.get(senderName)) {
      case null { { isBanned = false; banExpiresAt = 0 } };
      case (?rec) {
        let now = Time.now();
        if (rec.isBanned and now >= rec.banExpiresAt) {
          rec.isBanned := false;
          rec.banExpiresAt := 0;
        };
        let expiresAt : Nat = if (rec.banExpiresAt > 0) {
          rec.banExpiresAt.toNat()
        } else { 0 };
        { isBanned = rec.isBanned; banExpiresAt = expiresAt };
      };
    };
  };

  public func banUser(
    banRecords : Map.Map<Text, Types.UserBanRecord>,
    senderName : Text,
    durationMinutes : Nat
  ) : Bool {
    let rec = getOrCreateRecord(banRecords, senderName);
    let expiresAt = Time.now() + minutesToNanos(durationMinutes);
    rec.isBanned := true;
    rec.banExpiresAt := expiresAt;
    true;
  };

  public func unbanUser(
    banRecords : Map.Map<Text, Types.UserBanRecord>,
    senderName : Text
  ) : Bool {
    switch (banRecords.get(senderName)) {
      case null { false };
      case (?rec) {
        rec.isBanned := false;
        rec.banExpiresAt := 0;
        true;
      };
    };
  };

  // --- Typing indicators ---

  // Sets or clears typing state for a user
  public func setTyping(
    typingRecords : Map.Map<Text, Types.TypingRecord>,
    senderName : Text,
    isTyping : Bool
  ) {
    if (isTyping) {
      switch (typingRecords.get(senderName)) {
        case (?rec) { rec.lastTypingAt := Time.now() };
        case null {
          typingRecords.add(senderName, {
            senderName;
            var lastTypingAt = Time.now();
          });
        };
      };
    } else {
      typingRecords.remove(senderName);
    };
  };

  // Returns names of users currently typing (filters out stale records without mutating)
  public func getTypingUsers(
    typingRecords : Map.Map<Text, Types.TypingRecord>
  ) : [Text] {
    let now = Time.now();
    let active = List.empty<Text>();
    for ((k, rec) in typingRecords.entries()) {
      if (now - rec.lastTypingAt <= TYPING_EXPIRE_NANOS) {
        active.add(k);
      };
    };
    active.toArray();
  };

  // --- Online presence ---

  // Updates last-seen timestamp for a user
  public func updatePresence(
    presenceRecords : Map.Map<Text, Types.PresenceRecord>,
    senderName : Text
  ) {
    switch (presenceRecords.get(senderName)) {
      case (?rec) { rec.lastSeenAt := Time.now() };
      case null {
        presenceRecords.add(senderName, {
          senderName;
          var lastSeenAt = Time.now();
        });
      };
    };
  };

  // Returns names of online users (last seen within 30 seconds)
  public func getOnlineUsers(
    presenceRecords : Map.Map<Text, Types.PresenceRecord>
  ) : [Text] {
    let now = Time.now();
    let online = List.empty<Text>();
    for ((k, rec) in presenceRecords.entries()) {
      if (now - rec.lastSeenAt <= PRESENCE_EXPIRE_NANOS) {
        online.add(k);
      };
    };
    online.toArray();
  };

  // --- Read receipts ---

  // Marks all messages up to upToMessageId as read by senderName
  public func markMessagesRead(
    readReceipts : List.List<Types.ReadReceipt>,
    senderName : Text,
    upToMessageId : Nat
  ) {
    // Find the highest message ID already marked read by this user
    let maxAlready : Nat = readReceipts.foldLeft<Nat, Types.ReadReceipt>(
      0,
      func(acc : Nat, r : Types.ReadReceipt) : Nat {
        if (r.senderName == senderName and r.messageId > acc) {
          r.messageId
        } else { acc }
      }
    );
    // Add receipts only for new message IDs
    if (upToMessageId > maxAlready) {
      let now = Time.now();
      var i = maxAlready + 1;
      label addLoop while (i <= upToMessageId) {
        readReceipts.add({
          messageId = i;
          senderName;
          readAt = now;
        });
        i += 1;
      };
    };
  };

  // Returns names of users who read a specific message
  public func getReadReceipts(
    readReceipts : List.List<Types.ReadReceipt>,
    messageId : Nat
  ) : [Text] {
    readReceipts
      .filter(func(r : Types.ReadReceipt) : Bool = r.messageId == messageId)
      .map<Types.ReadReceipt, Text>(func(r : Types.ReadReceipt) : Text = r.senderName)
      .toArray();
  };
};
