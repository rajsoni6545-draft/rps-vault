import Common "common";

module {
  public type FileRecord = {
    id : Common.FileId;
    var name : Text;
    var size : Nat;
    var fileType : Text;
    var uploadedAt : Common.Timestamp;
    var isCompressed : Bool;
    var originalSize : Nat;
    var compressedSize : Nat;
    var isFavorite : Bool;
    var shareToken : ?Common.ShareToken;
    var publicUrl : Text;
    var subject : Text;
  };

  // Shared (serializable) version returned by the API
  public type FilePublic = {
    id : Common.FileId;
    name : Text;
    size : Nat;
    fileType : Text;
    uploadedAt : Common.Timestamp;
    isCompressed : Bool;
    originalSize : Nat;
    compressedSize : Nat;
    isFavorite : Bool;
    shareToken : ?Common.ShareToken;
    publicUrl : Text;
    subject : Text;
  };

  public type FileUploadInput = {
    name : Text;
    size : Nat;
    fileType : Text;
  };

  // Returned when downloading a file blob
  public type FileDownload = {
    id : Common.FileId;
    name : Text;
    fileType : Text;
    blob : Blob;
  };
};
