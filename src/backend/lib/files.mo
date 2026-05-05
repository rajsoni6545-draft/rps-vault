import Array "mo:core/Array";
import Blob "mo:core/Blob";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Types "../types/files";
import Common "../types/common";

module {
  // Helper: convert internal FileRecord to public FilePublic
  func toPublic(f : Types.FileRecord) : Types.FilePublic {
    {
      id = f.id;
      name = f.name;
      size = f.size;
      fileType = f.fileType;
      uploadedAt = f.uploadedAt;
      isCompressed = f.isCompressed;
      originalSize = f.originalSize;
      compressedSize = f.compressedSize;
      isFavorite = f.isFavorite;
      shareToken = f.shareToken;
      publicUrl = f.publicUrl;
      subject = f.subject;
    };
  };

  // Assembles all staged chunk Blobs into a single contiguous Blob.
  // This is O(n) in total bytes but is only called ONCE per upload (in markComplete)
  // rather than on every appendChunk call.
  func assembleBlob(chunks : List.List<Blob>) : Blob {
    // Fast path: single chunk
    if (chunks.size() == 1) {
      switch (chunks.first()) {
        case (?b) { return b };
        case null {};
      };
    };
    // Collect all byte arrays and flatten into one
    let arrays : [Nat8] = chunks
      .map<Blob, [Nat8]>(func(b) { b.toArray() })
      .toArray()
      .flatten();
    Blob.fromArray(arrays);
  };

  // Returns all file records as public structs — incomplete uploads are excluded.
  // incompleteUploads is a Set (Map<FileId, ()>) of fileIds still being uploaded.
  // A file only appears in the list once markComplete() removes its ID from the set.
  public func listFiles(
    files : List.List<Types.FileRecord>,
    incompleteUploads : Map.Map<Common.FileId, Bool>
  ) : [Types.FilePublic] {
    files
      .filter(func(f : Types.FileRecord) : Bool {
        // Only show files NOT in the incompleteUploads set
        switch (incompleteUploads.get(f.id)) {
          case null { true };
          case (?_) { false };
        }
      })
      .map<Types.FileRecord, Types.FilePublic>(func(f) { toPublic(f) })
      .toArray()
  };

  // Returns a single file record
  public func getFile(
    files : List.List<Types.FileRecord>,
    id : Common.FileId
  ) : ?Types.FilePublic {
    switch (files.find(func(f) { f.id == id })) {
      case (?f) { ?toPublic(f) };
      case null { null };
    };
  };

  // Registers a file metadata record AND stores blob content (first chunk).
  // blobs maps FileId -> List<Blob> (chunk staging list).
  // The first chunk is stored as a one-element list.
  public func addFile(
    files : List.List<Types.FileRecord>,
    blobs : Map.Map<Common.FileId, List.List<Blob>>,
    nextId : Nat,
    input : Types.FileUploadInput,
    blob : Blob
  ) : Common.FileId {
    let chunkSize = blob.size();
    let record : Types.FileRecord = {
      id = nextId;
      var name = input.name;
      // Track total declared size for progress display; actual size is finalized in markComplete
      var size = if (chunkSize > 0) { chunkSize } else { input.size };
      var fileType = input.fileType;
      var uploadedAt = Time.now();
      var isCompressed = false;
      var originalSize = if (chunkSize > 0) { chunkSize } else { input.size };
      var compressedSize = 0;
      var isFavorite = false;
      var shareToken = null;
      var publicUrl = nextId.toText();
      var subject = "General";
    };
    files.add(record);
    // Store the first chunk in a new staging list — O(1)
    let chunkList = List.singleton(blob);
    blobs.add(nextId, chunkList);
    nextId;
  };

  // Downloads a file blob by id.
  // Assembles chunks on-the-fly for reading.
  public func downloadFile(
    files : List.List<Types.FileRecord>,
    blobs : Map.Map<Common.FileId, List.List<Blob>>,
    id : Common.FileId
  ) : ?Types.FileDownload {
    switch (files.find(func(f) { f.id == id })) {
      case null { null };
      case (?f) {
        switch (blobs.get(id)) {
          case null { null };
          case (?chunks) {
            ?{
              id = f.id;
              name = f.name;
              fileType = f.fileType;
              blob = assembleBlob(chunks);
            };
          };
        };
      };
    };
  };

  // Deletes a file record AND its stored blob chunks
  public func deleteFile(
    files : List.List<Types.FileRecord>,
    blobs : Map.Map<Common.FileId, List.List<Blob>>,
    shareTokens : Map.Map<Common.ShareToken, Common.FileId>,
    id : Common.FileId
  ) : Bool {
    let before = files.size();
    // Remove any share token for this file
    let tokenEntry = shareTokens.entries().find(func(entry) {
      let (_, fid) = entry;
      fid == id
    });
    switch (tokenEntry) {
      case (?(tok, _)) { shareTokens.remove(tok) };
      case null {};
    };
    // Remove blob chunks from storage
    blobs.remove(id);
    // Filter out the file metadata
    let remaining = files.filter(func(f) { f.id != id });
    files.clear();
    files.append(remaining);
    files.size() < before;
  };

  // Renames a file
  public func renameFile(
    files : List.List<Types.FileRecord>,
    id : Common.FileId,
    newName : Text
  ) : Bool {
    switch (files.find(func(f) { f.id == id })) {
      case null { false };
      case (?f) {
        f.name := newName;
        true;
      };
    };
  };

  // Marks a file as compressed with size info
  public func markCompressed(
    files : List.List<Types.FileRecord>,
    id : Common.FileId,
    compressedSize : Nat
  ) : Bool {
    switch (files.find(func(f) { f.id == id })) {
      case null { false };
      case (?f) {
        f.isCompressed := true;
        f.compressedSize := compressedSize;
        f.size := compressedSize;
        true;
      };
    };
  };

  // Toggles favorite on a file
  public func toggleFileFavorite(
    files : List.List<Types.FileRecord>,
    id : Common.FileId
  ) : Bool {
    switch (files.find(func(f) { f.id == id })) {
      case null { false };
      case (?f) {
        f.isFavorite := not f.isFavorite;
        true;
      };
    };
  };

  // Generates a share token for a file
  public func shareFile(
    files : List.List<Types.FileRecord>,
    shareTokens : Map.Map<Common.ShareToken, Common.FileId>,
    id : Common.FileId
  ) : ?Common.ShareToken {
    switch (files.find(func(f) { f.id == id })) {
      case null { null };
      case (?f) {
        // Remove any existing token for this file
        switch (f.shareToken) {
          case (?old) { shareTokens.remove(old) };
          case null {};
        };
        let token = "file-" # id.toText() # "-" # Time.now().toText();
        shareTokens.add(token, id);
        f.shareToken := ?token;
        ?token;
      };
    };
  };

  // Revokes a file's share token
  public func revokeFileShare(
    files : List.List<Types.FileRecord>,
    shareTokens : Map.Map<Common.ShareToken, Common.FileId>,
    id : Common.FileId
  ) : Bool {
    switch (files.find(func(f) { f.id == id })) {
      case null { false };
      case (?f) {
        switch (f.shareToken) {
          case null { false };
          case (?tok) {
            shareTokens.remove(tok);
            f.shareToken := null;
            true;
          };
        };
      };
    };
  };

  // Looks up a file by share token
  public func getFileByToken(
    files : List.List<Types.FileRecord>,
    shareTokens : Map.Map<Common.ShareToken, Common.FileId>,
    token : Common.ShareToken
  ) : ?Types.FilePublic {
    switch (shareTokens.get(token)) {
      case null { null };
      case (?fid) { getFile(files, fid) };
    };
  };

  // Checks if a filename already exists (duplicate detection)
  public func isDuplicateFileName(
    files : List.List<Types.FileRecord>,
    name : Text
  ) : Bool {
    files.any(func(f) { f.name == name });
  };

  // Sets the subject of a file by id. Returns true if found and updated.
  public func setFileSubject(
    files : List.List<Types.FileRecord>,
    id : Common.FileId,
    subject : Text
  ) : Bool {
    switch (files.find(func(f) { f.id == id })) {
      case null { false };
      case (?f) {
        f.subject := subject;
        true;
      };
    };
  };

  // Appends a chunk blob to the staging list for a file — O(1) operation.
  // No byte copying; the new chunk Blob is simply pushed onto the list.
  // The final Blob is assembled only once, in markComplete().
  //
  // This replaces the old approach of Blob.fromArray(existing.toArray().concat(chunkBytes))
  // which was O(accumulated size) per call, causing timeouts on large files.
  public func appendChunk(
    files : List.List<Types.FileRecord>,
    blobs : Map.Map<Common.FileId, List.List<Blob>>,
    id : Common.FileId,
    chunk : Blob
  ) : Bool {
    switch (files.find(func(f) { f.id == id })) {
      case null { false };
      case (?f) {
        switch (blobs.get(id)) {
          case null { false };
          case (?chunks) {
            // O(1): just push the new chunk blob onto the list
            chunks.add(chunk);
            // Update size to reflect running total of uploaded bytes (for progress/resume)
            let newSize = f.size + chunk.size();
            f.size := newSize;
            f.originalSize := newSize;
            true;
          };
        };
      };
    };
  };

  // Returns a slice of the assembled file blob for chunked download.
  // chunkIndex is 0-based. chunkSize is bytes per chunk (e.g. 1_500_000).
  // Returns null if file/blob not found or chunkIndex is out of range.
  public func downloadFileChunk(
    files : List.List<Types.FileRecord>,
    blobs : Map.Map<Common.FileId, List.List<Blob>>,
    id : Common.FileId,
    chunkIndex : Nat,
    chunkSize : Nat
  ) : ?{ chunk : Blob; totalSize : Nat; totalChunks : Nat } {
    switch (files.find(func(f) { f.id == id })) {
      case null { null };
      case (?_) {
        switch (blobs.get(id)) {
          case null { null };
          case (?chunks) {
            // Assemble the complete blob for slicing
            let b = assembleBlob(chunks);
            let totalSize = b.size();
            let safeChunkSize = if (chunkSize == 0) { 1_500_000 } else { chunkSize };
            let totalChunks = if (totalSize == 0) { 1 } else {
              (totalSize - 1) / safeChunkSize + 1
            };
            let start = chunkIndex * safeChunkSize;
            // Out of range — chunkIndex past end of file
            if (start >= totalSize and totalSize > 0) {
              null
            } else {
              let end = if (start + safeChunkSize > totalSize) { totalSize } else { start + safeChunkSize };
              let blobBytes = b.toArray();
              let sliceLen = if (end >= start) { end - start } else { 0 };
              let slice = Array.tabulate(sliceLen, func(i : Nat) : Nat8 { blobBytes[start + i] });
              ?{
                chunk = Blob.fromArray(slice);
                totalSize;
                totalChunks;
              }
            }
          };
        };
      };
    };
  };

  // Returns total bytes stored across all files (uses current size field)
  public func totalStorageUsed(
    files : List.List<Types.FileRecord>
  ) : Nat {
    files.foldLeft<Nat, Types.FileRecord>(0, func(acc, f) { acc + f.size })
  };

  // Returns the current number of bytes stored for a file (complete or partial).
  // During upload, this is the sum of all chunk sizes received so far.
  // Used by the frontend to determine where to resume a chunked upload.
  public func getUploadedSize(
    files : List.List<Types.FileRecord>,
    id : Common.FileId
  ) : Nat {
    switch (files.find(func(f) { f.id == id })) {
      case null { 0 };
      case (?f) { f.size };
    };
  };

  // Removes a fileId from the incompleteUploads set, making it visible in listFiles.
  // ALSO assembles the final Blob from staged chunks and replaces the chunk list
  // with a single-element list containing the assembled Blob.
  // This ensures downloadFile() and downloadFileChunk() read the complete file.
  // Must be called by the frontend only after ALL chunks have been uploaded.
  // Returns false if the file ID is not found in files.
  public func markComplete(
    files : List.List<Types.FileRecord>,
    blobs : Map.Map<Common.FileId, List.List<Blob>>,
    incompleteUploads : Map.Map<Common.FileId, Bool>,
    id : Common.FileId
  ) : Bool {
    switch (files.find(func(f) { f.id == id })) {
      case null { false };
      case (?f) {
        // Assemble the final Blob ONCE from all staged chunks
        switch (blobs.get(id)) {
          case (?chunks) {
            let assembled = assembleBlob(chunks);
            // Replace the chunk staging list with a single-element list
            // so future reads (download) get the complete file efficiently
            let finalList = List.singleton(assembled);
            blobs.add(id, finalList);
            // Update size to the true final byte count
            f.size := assembled.size();
            f.originalSize := assembled.size();
          };
          case null {
            // No chunks stored — this can happen if uploadFile was called with
            // an empty blob and no appendChunk calls. Still mark complete.
          };
        };
        incompleteUploads.remove(id);
        true;
      };
    };
  };
};
