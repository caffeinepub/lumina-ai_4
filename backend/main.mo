import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  type LocationEntry = {
    id : Nat;
    latitude : Float;
    longitude : Float;
    timestamp : Int;
    description : Text;
  };

  let locationEntries = Map.empty<Nat, LocationEntry>();
  var nextId = 0;

  public shared ({ caller }) func addLocation(latitude : Float, longitude : Float, timestamp : Int, description : Text) : async Nat {
    let id = nextId;
    let entry : LocationEntry = {
      id;
      latitude;
      longitude;
      timestamp;
      description;
    };
    locationEntries.add(id, entry);
    nextId += 1;
    id;
  };

  public query ({ caller }) func getLocation(id : Nat) : async LocationEntry {
    switch (locationEntries.get(id)) {
      case (?entry) { entry };
      case (null) { Runtime.trap("Location entry with ID " # id.toText() # " does not exist.") };
    };
  };

  public shared ({ caller }) func updateLocation(id : Nat, latitude : Float, longitude : Float, timestamp : Int, description : Text) : async () {
    if (not locationEntries.containsKey(id)) {
      Runtime.trap("Location entry with ID " # id.toText() # " does not exist.");
    };
    let entry : LocationEntry = {
      id;
      latitude;
      longitude;
      timestamp;
      description;
    };
    locationEntries.add(id, entry);
  };

  public shared ({ caller }) func deleteLocation(id : Nat) : async () {
    if (not locationEntries.containsKey(id)) {
      Runtime.trap("Location entry with ID " # id.toText() # " does not exist.");
    };
    locationEntries.remove(id);
  };

  public query ({ caller }) func getAllLocations() : async [LocationEntry] {
    let locationsList = List.empty<LocationEntry>();
    for ((id, entry) in locationEntries.entries()) {
      locationsList.add(entry);
    };
    locationsList.toArray();
  };
};
