import List "mo:core/List";
import FileTypes "../types/files";
import FilesLib "../lib/files";

mixin (
  files : List.List<FileTypes.FileRecord>
) {
  // Returns { used: Nat; quota: Nat } — quota is 1 GB in bytes
  public query func getStorageStats() : async { used : Nat; quota : Nat } {
    {
      used = FilesLib.totalStorageUsed(files);
      quota = 1_073_741_824;
    };
  };
};
