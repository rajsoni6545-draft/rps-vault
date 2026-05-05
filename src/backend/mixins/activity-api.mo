import List "mo:core/List";
import ActivityTypes "../types/activity";
import ActivityLib "../lib/activity";

mixin (
  activityFeed : List.List<ActivityTypes.ActivityEntry>
) {
  public query func getActivity(offset : Nat, limit : Nat) : async [ActivityTypes.ActivityEntry] {
    ActivityLib.getActivity(activityFeed, offset, limit);
  };
};
