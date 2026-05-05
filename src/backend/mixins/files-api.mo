import List "mo:core/List";
import Map "mo:core/Map";
import FileTypes "../types/files";
import ActivityTypes "../types/activity";
import Common "../types/common";
import FilesLib "../lib/files";
import ActivityLib "../lib/activity";

mixin (
  files : List.List<FileTypes.FileRecord>,
  // fileBlobs maps FileId -> List<Blob> (chunk staging list).
  // Each appendFileChunk call pushes one Blob onto the list — O(1), no copying.
  // The final Blob is assembled ONCE in markUploadComplete via FilesLib.markComplete().
  fileBlobs : Map.Map<Common.FileId, List.List<Blob>>,
  fileShareTokens : Map.Map<Common.ShareToken, Common.FileId>,
  activityFeed : List.List<ActivityTypes.ActivityEntry>,
  fileCounters : List.List<Nat>,
  // incompleteUploads: tracks file IDs whose upload is still in progress.
  // Files in this set are hidden from listFiles until markUploadComplete is called.
  // Using a separate Map<FileId, Bool> avoids any stable-type migration issues
  // (no changes to FileRecord schema).
  incompleteUploads : Map.Map<Common.FileId, Bool>
) {
  // fileCounters[0] = nextFileId, fileCounters[1] = nextActivityId
  // List is always initialized with 2 elements — safe to call .at(0)

  func nextFileId() : Nat { fileCounters.at(0) };
  func bumpFileId() { fileCounters.put(0, nextFileId() + 1) };
  func nextFileActivityId() : Nat { fileCounters.at(1) };
  func bumpFileActivityId() { fileCounters.put(1, nextFileActivityId() + 1) };

  // --- File CRUD ---

  // Lists only fully-uploaded files (uploadComplete = true).
  // Files whose upload is still in progress are hidden from the vault.
  public query func listFiles() : async [FileTypes.FilePublic] {
    FilesLib.listFiles(files, incompleteUploads);
  };

  public query func getFile(id : Common.FileId) : async ?FileTypes.FilePublic {
    FilesLib.getFile(files, id);
  };

  // Upload file: accepts metadata + binary blob content (first chunk).
  // The file is registered as incomplete immediately (hidden from listFiles).
  // The frontend must call markUploadComplete after all chunks are uploaded.
  //
  // SIZE NOTE: There are NO size guards in this function or anywhere in the
  // backend file upload path. Files of any size are accepted, subject only to
  // the Internet Computer's per-message Candid payload limit (~4MB per call).
  // The frontend uses 1.5MB chunks which are well below this limit.
  public func uploadFile(input : FileTypes.FileUploadInput, blob : Blob) : async Common.FileId {
    let id = FilesLib.addFile(files, fileBlobs, nextFileId(), input, blob);
    // Mark as incomplete — the file is invisible until markUploadComplete is called
    incompleteUploads.add(id, true);
    bumpFileId();
    ActivityLib.logActivity(activityFeed, nextFileActivityId(), #uploadFile, input.name);
    bumpFileActivityId();
    id;
  };

  // Append a chunk to an existing file (chunked upload — subsequent chunks after uploadFile).
  // fileId must have been returned by a prior uploadFile call.
  // NO size guard — accepts any chunk size up to the IC per-message limit (~4MB).
  public func appendFileChunk(fileId : Common.FileId, chunk : Blob) : async Bool {
    FilesLib.appendChunk(files, fileBlobs, fileId, chunk);
  };

  // Upload file with explicit completion status — use this when the frontend needs a
  // clear done/error signal rather than relying on promise resolution alone.
  public func uploadFileWithStatus(
    input : FileTypes.FileUploadInput,
    blob : Blob
  ) : async { #ok : { id : Common.FileId; status : Text }; #err : Text } {
    let id = FilesLib.addFile(files, fileBlobs, nextFileId(), input, blob);
    // Mark as incomplete — frontend must call markUploadComplete after all chunks
    incompleteUploads.add(id, true);
    bumpFileId();
    ActivityLib.logActivity(activityFeed, nextFileActivityId(), #uploadFile, input.name);
    bumpFileActivityId();
    #ok({ id; status = "done" });
  };

  // Download file: returns metadata + blob content
  public query func downloadFile(id : Common.FileId) : async ?FileTypes.FileDownload {
    FilesLib.downloadFile(files, fileBlobs, id);
  };

  // Download a specific chunk of a file for chunked download (avoids IC 2MB response limit).
  // chunkIndex is 0-based. chunkSize is the desired chunk size in bytes (max ~1.5MB recommended).
  // Returns null if file not found or chunkIndex out of range.
  public query func downloadFileChunk(
    id : Common.FileId,
    chunkIndex : Nat,
    chunkSize : Nat
  ) : async ?{ chunk : Blob; totalSize : Nat; totalChunks : Nat } {
    FilesLib.downloadFileChunk(files, fileBlobs, id, chunkIndex, chunkSize);
  };

  public func deleteFile(id : Common.FileId) : async Bool {
    let nameOpt = switch (FilesLib.getFile(files, id)) {
      case (?f) { f.name };
      case null { "" };
    };
    let ok = FilesLib.deleteFile(files, fileBlobs, fileShareTokens, id);
    if (ok) {
      // Clean up any incomplete upload tracking for this file
      incompleteUploads.remove(id);
      ActivityLib.logActivity(activityFeed, nextFileActivityId(), #deleteFile, nameOpt);
      bumpFileActivityId();
    };
    ok;
  };

  public func renameFile(id : Common.FileId, newName : Text) : async Bool {
    let ok = FilesLib.renameFile(files, id, newName);
    if (ok) {
      ActivityLib.logActivity(activityFeed, nextFileActivityId(), #renameFile, newName);
      bumpFileActivityId();
    };
    ok;
  };

  // --- Compression ---

  public func markFileCompressed(id : Common.FileId, compressedSize : Nat) : async Bool {
    let ok = FilesLib.markCompressed(files, id, compressedSize);
    if (ok) {
      let name = switch (FilesLib.getFile(files, id)) {
        case (?f) { f.name };
        case null { "" };
      };
      ActivityLib.logActivity(activityFeed, nextFileActivityId(), #compressFile, name);
      bumpFileActivityId();
    };
    ok;
  };

  // --- Favorites ---

  public func toggleFileFavorite(id : Common.FileId) : async Bool {
    FilesLib.toggleFileFavorite(files, id);
  };

  // --- Sharing ---

  public func shareFile(id : Common.FileId) : async ?Common.ShareToken {
    let result = FilesLib.shareFile(files, fileShareTokens, id);
    switch (result) {
      case (?_) {
        let name = switch (FilesLib.getFile(files, id)) {
          case (?f) { f.name };
          case null { "" };
        };
        ActivityLib.logActivity(activityFeed, nextFileActivityId(), #shareFile, name);
        bumpFileActivityId();
      };
      case null {};
    };
    result;
  };

  public func revokeFileShare(id : Common.FileId) : async Bool {
    let ok = FilesLib.revokeFileShare(files, fileShareTokens, id);
    if (ok) {
      let name = switch (FilesLib.getFile(files, id)) {
        case (?f) { f.name };
        case null { "" };
      };
      ActivityLib.logActivity(activityFeed, nextFileActivityId(), #revokeShare, name);
      bumpFileActivityId();
    };
    ok;
  };

  public query func getFileByToken(token : Common.ShareToken) : async ?FileTypes.FilePublic {
    FilesLib.getFileByToken(files, fileShareTokens, token);
  };

  // --- Utilities ---

  public query func isDuplicateFileName(name : Text) : async Bool {
    FilesLib.isDuplicateFileName(files, name);
  };

  // Sets the subject for an existing file. Returns true if found and updated.
  // Subject values: "General", "Geography", "Civics", "History", "Economics",
  // "Biology", "Chemistry", "Physics", "English", "Maths", "Hindi", "Sanskrit", "IT", "AI"
  public func setFileSubject(fileId : Common.FileId, subject : Text) : async Bool {
    FilesLib.setFileSubject(files, fileId, subject);
  };

  // Returns how many bytes are currently stored for a file (complete or partial).
  // The frontend uses this to calculate which chunk to resume from on retry.
  public query func getUploadedSize(fileId : Common.FileId) : async Nat {
    FilesLib.getUploadedSize(files, fileId);
  };

  // Marks all chunks received — assembles the final Blob from staged chunks,
  // then makes the file visible in listFiles.
  // Must be called by the frontend once every chunk has been uploaded.
  // Returns false if the fileId is not found.
  public func markUploadComplete(fileId : Common.FileId) : async Bool {
    FilesLib.markComplete(files, fileBlobs, incompleteUploads, fileId);
  };
};
