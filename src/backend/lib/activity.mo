import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/activity";
import Common "../types/common";

module {
  // Appends a new activity entry
  public func logActivity(
    feed : List.List<Types.ActivityEntry>,
    nextId : Nat,
    action : Types.ActionKind,
    targetName : Text
  ) : () {
    let entry : Types.ActivityEntry = {
      id = nextId;
      action;
      targetName;
      timestamp = Time.now();
    };
    feed.add(entry);
  };

  // Returns a page of the most-recent activity entries (newest first)
  public func getActivity(
    feed : List.List<Types.ActivityEntry>,
    offset : Nat,
    limit : Nat
  ) : [Types.ActivityEntry] {
    let total = feed.size();
    if (offset >= total) {
      return [];
    };
    // Reverse to get newest-first, then slice
    let reversed = feed.reverse();
    let fromInclusive : Int = offset;
    let toExclusive : Int = if (offset + limit > total) { total } else { offset + limit };
    reversed.sliceToArray(fromInclusive, toExclusive);
  };
};
