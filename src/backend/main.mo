import List "mo:core/List";
import Map "mo:core/Map";
import NoteTypes "types/notes";
import FileTypes "types/files";
import ActivityTypes "types/activity";
import ChatTypes "types/chat";
import StudyTypes "types/study";
import Common "types/common";
import NotesApi "mixins/notes-api";
import FilesApi "mixins/files-api";
import ActivityApi "mixins/activity-api";
import StorageApi "mixins/storage-api";
import ChatApi "mixins/chat-api";
import StudyApi "mixins/study-api";





actor {
  // --- State ---
  let notes = List.empty<NoteTypes.Note>();
  let files = List.empty<FileTypes.FileRecord>();
  // Blob storage: maps FileId -> chunk staging list (List<Blob>).
  // Each appendFileChunk call pushes one Blob onto the list — O(1), no copying.
  // The final Blob is assembled once in markUploadComplete.
  let fileBlobs = Map.empty<Common.FileId, List.List<Blob>>();
  let activityFeed = List.empty<ActivityTypes.ActivityEntry>();
  let noteShareTokens = Map.empty<Common.ShareToken, Common.NoteId>();
  let fileShareTokens = Map.empty<Common.ShareToken, Common.FileId>();
  // Counter lists: [0] = entity id counter, [1] = activity id counter
  // Initialized to [1, 1] — always non-empty, safe to call .at(0)
  let noteCounters = List.fromArray<Nat>([1, 1]);
  let fileCounters = List.fromArray<Nat>([1, 1]);
  // Tracks file IDs whose upload is still in progress (hidden from listFiles).
  // When markUploadComplete is called, the ID is removed from this map.
  // Using a separate Map avoids any stable-type migration issue with FileRecord.
  let incompleteUploads = Map.empty<Common.FileId, Bool>();

  // --- Chat state ---
  let chatMessages = List.empty<ChatTypes.ChatMessage>();
  let chatBanRecords = Map.empty<Text, ChatTypes.UserBanRecord>();
  // chatCounters[0] = nextMessageId
  let chatCounters = List.fromArray<Nat>([1]);
  let chatTypingRecords = Map.empty<Text, ChatTypes.TypingRecord>();
  let chatPresenceRecords = Map.empty<Text, ChatTypes.PresenceRecord>();
  let chatReadReceipts = List.empty<ChatTypes.ReadReceipt>();

  // --- Study state ---
  let studySessions = List.empty<StudyTypes.StudySessionInternal>();
  let studyTasks = List.empty<StudyTypes.TaskInternal>();
  let studyBookmarks = List.empty<StudyTypes.BookmarkInternal>();
  // studyCounters[0] = nextSessionId, [1] = nextTaskId, [2] = nextBookmarkId
  let studyCounters = List.fromArray<Nat>([1, 1, 1]);

  // --- Mixins ---
  include NotesApi(notes, noteShareTokens, activityFeed, noteCounters);
  include FilesApi(files, fileBlobs, fileShareTokens, activityFeed, fileCounters, incompleteUploads);
  include ActivityApi(activityFeed);
  include StorageApi(files);
  include ChatApi(chatMessages, chatBanRecords, chatCounters, chatTypingRecords, chatPresenceRecords, chatReadReceipts);
  include StudyApi(studySessions, studyTasks, studyBookmarks, studyCounters, notes);
};
