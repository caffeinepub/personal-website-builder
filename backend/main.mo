import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Text "mo:core/Text";

actor {
  public type DataProviderId = Text;
  public type WidgetId = Nat;
  public type PageId = Nat;
  public type ElementId = Nat;
  public type SourceElementId = Nat;

  public type DataProvider = {
    #localJSON : {
      name : Text;
      id : DataProviderId;
      content : Text;
    };
    #apiProvider : {
      name : Text;
      id : DataProviderId;
      content : Text;
    };
  };

  public type DataProviders = [DataProvider];

  public type VariableDefinition = {
    name : Text;
    providerId : DataProviderId;
    path : Text;
  };

  public type AssignedVariable = {
    variableName : Text;
    path : Text;
  };

  public type Widget = {
    #textInput : { labelText : Text };
    #selectInput : { labelText : Text; options : [Text] };
    #paragraph : { content : Text };
  };

  public type Widgets = [Widget];

  public type Element = {
    id : ElementId;
    widget : Widget;
    assignedVariables : [AssignedVariable];
    x : Float;
    y : Float;
  };

  public type Elements = [Element];

  public type Page = {
    id : PageId;
    name : Text;
    elements : Elements;
  };

  public type Pages = [Page];

  public type AlignmentLine = {
    startX : Float;
    startY : Float;
    endX : Float;
    endY : Float;
    threshold : Float;
  };

  public type AlignmentLines = [AlignmentLine];

  public type Transformation = {
    originElementId : SourceElementId;
    translationX : Float;
    translationY : Float;
    scale : Float;
    rotation : Float;
  };

  public type BuilderState = {
    dataProviders : DataProviders;
    variableDefinitions : [VariableDefinition];
    widgets : Widgets;
    pages : Pages;
    alignmentLines : AlignmentLines;
    transformations : [Transformation];
    pendingSourceElementId : ?SourceElementId;
  };

  module BuilderState {
    public func compare(a : BuilderState, b : BuilderState) : Order.Order {
      a.pages.compare<Page>(
        b.pages,
      );
    };
  };

  module Page {
    public func compare(a : Page, b : Page) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  public type AppState = {
    sessions : [(Principal, BuilderState)];
    lastSavedState : ?BuilderState;
  };

  let builderStates = Map.empty<Principal, BuilderState>();

  public shared ({ caller }) func saveState(state : BuilderState) : async () {
    builderStates.add(caller, state);
  };

  public query ({ caller }) func getState() : async BuilderState {
    switch (builderStates.get(caller)) {
      case (null) {
        Runtime.trap("State not found");
      };
      case (?state) { state };
    };
  };

  public query ({ caller }) func listAllStates() : async [(Principal, BuilderState)] {
    builderStates.entries().toArray();
  };
};
