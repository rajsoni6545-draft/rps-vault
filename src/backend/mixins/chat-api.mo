import List "mo:core/List";
import Map "mo:core/Map";
import ChatTypes "../types/chat";
import ChatLib "../lib/chat";

mixin (
  chatMessages : List.List<ChatTypes.ChatMessage>,
  chatBanRecords : Map.Map<Text, ChatTypes.UserBanRecord>,
  chatCounters : List.List<Nat>,
  chatTypingRecords : Map.Map<Text, ChatTypes.TypingRecord>,
  chatPresenceRecords : Map.Map<Text, ChatTypes.PresenceRecord>,
  chatReadReceipts : List.List<ChatTypes.ReadReceipt>
) {
  // chatCounters[0] = nextMessageId
  func nextMsgId() : Nat { chatCounters.at(0) };
  func bumpMsgId() { chatCounters.put(0, nextMsgId() + 1) };

  // Helper: check ban before any send operation
  func checkBan(senderName : Text) : ?Text {
    let status = ChatLib.getChatBanStatus(chatBanRecords, senderName);
    if (status.isBanned) {
      ?("You are temporarily banned from chat.")
    } else {
      null
    };
  };

  // --- Messages ---

  public func sendMessage(
    senderName : Text,
    content : Text,
    replyToId : ?Nat
  ) : async { #ok : Nat; #err : Text } {
    switch (checkBan(senderName)) {
      case (?errMsg) { return #err(errMsg) };
      case null {};
    };
    if (content.size() == 0) {
      return #err("Message content cannot be empty.");
    };
    let msg = ChatLib.addMessage(chatMessages, nextMsgId(), senderName, content, replyToId);
    bumpMsgId();
    #ok(msg.id);
  };

  public func editMessage(
    messageId : Nat,
    senderName : Text,
    newContent : Text
  ) : async { #ok; #err : Text } {
    if (newContent.size() == 0) {
      return #err("Edited content cannot be empty.");
    };
    ChatLib.editMessage(chatMessages, messageId, senderName, newContent);
  };

  public func deleteMessage(
    messageId : Nat,
    senderName : Text
  ) : async { #ok; #err : Text } {
    ChatLib.deleteMessage(chatMessages, messageId, senderName);
  };

  public func forwardMessage(
    originalMessageId : Nat,
    senderName : Text
  ) : async { #ok : Nat; #err : Text } {
    switch (checkBan(senderName)) {
      case (?errMsg) { return #err(errMsg) };
      case null {};
    };
    switch (ChatLib.forwardMessage(chatMessages, nextMsgId(), originalMessageId, senderName)) {
      case (#ok(msg)) {
        bumpMsgId();
        #ok(msg.id);
      };
      case (#err(e)) { #err(e) };
    };
  };

  public func sendFileMessage(
    senderName : Text,
    fileName : Text,
    fileUrl : Text,
    fileSize : Nat,
    fileType : Text,
    replyToId : ?Nat
  ) : async { #ok : Nat; #err : Text } {
    switch (checkBan(senderName)) {
      case (?errMsg) { return #err(errMsg) };
      case null {};
    };
    if (fileName.size() == 0 or fileUrl.size() == 0) {
      return #err("File name and URL are required.");
    };
    let msg = ChatLib.addFileMessage(
      chatMessages, nextMsgId(), senderName,
      fileName, fileUrl, fileSize, fileType, replyToId
    );
    bumpMsgId();
    #ok(msg.id);
  };

  public query func getMessages(limit : Nat) : async [ChatTypes.ChatMessage] {
    ChatLib.getMessages(chatMessages, limit);
  };

  public query func getMessageCount() : async Nat {
    ChatLib.getMessageCount(chatMessages);
  };

  // --- Pin messages ---

  public func pinMessage(messageId : Nat) : async { #ok; #err : Text } {
    ChatLib.pinMessage(chatMessages, messageId);
  };

  public func unpinMessage(messageId : Nat) : async { #ok; #err : Text } {
    ChatLib.unpinMessage(chatMessages, messageId);
  };

  public query func getPinnedMessages() : async [ChatTypes.ChatMessage] {
    ChatLib.getPinnedMessages(chatMessages);
  };

  // --- Violation / ban tracking ---

  public func reportViolation(senderName : Text) : async Nat {
    ChatLib.reportViolation(chatBanRecords, senderName);
  };

  public query func getChatBanStatus(senderName : Text) : async { isBanned : Bool; banExpiresAt : Nat } {
    ChatLib.getChatBanStatus(chatBanRecords, senderName);
  };

  public func banUser(senderName : Text, durationMinutes : Nat) : async Bool {
    ChatLib.banUser(chatBanRecords, senderName, durationMinutes);
  };

  public func unbanUser(senderName : Text) : async Bool {
    ChatLib.unbanUser(chatBanRecords, senderName);
  };

  // --- Typing indicators ---

  public func setTyping(senderName : Text, isTyping : Bool) : async () {
    ChatLib.setTyping(chatTypingRecords, senderName, isTyping);
  };

  public query func getTypingUsers() : async [Text] {
    ChatLib.getTypingUsers(chatTypingRecords);
  };

  // --- Online presence ---

  public func updatePresence(senderName : Text) : async () {
    ChatLib.updatePresence(chatPresenceRecords, senderName);
  };

  public query func getOnlineUsers() : async [Text] {
    ChatLib.getOnlineUsers(chatPresenceRecords);
  };

  // --- Read receipts ---

  public func markMessagesRead(senderName : Text, upToMessageId : Nat) : async () {
    ChatLib.markMessagesRead(chatReadReceipts, senderName, upToMessageId);
  };

  public query func getReadReceipts(messageId : Nat) : async [Text] {
    ChatLib.getReadReceipts(chatReadReceipts, messageId);
  };

  // --- Message delivery ---

  public func markDelivered(senderName : Text, upToMessageId : Nat) : async () {
    ChatLib.markDelivered(chatMessages, senderName, upToMessageId);
  };
};
