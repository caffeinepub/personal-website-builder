import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type DataProviders = Array<DataProvider>;
export interface Transformation {
    rotation: number;
    originElementId: SourceElementId;
    scale: number;
    translationX: number;
    translationY: number;
}
export type Widget = {
    __kind__: "selectInput";
    selectInput: {
        labelText: string;
        options: Array<string>;
    };
} | {
    __kind__: "textInput";
    textInput: {
        labelText: string;
    };
} | {
    __kind__: "paragraph";
    paragraph: {
        content: string;
    };
};
export type Elements = Array<Element>;
export interface AlignmentLine {
    startX: number;
    startY: number;
    threshold: number;
    endX: number;
    endY: number;
}
export interface AssignedVariable {
    path: string;
    variableName: string;
}
export type DataProviderId = string;
export interface BuilderState {
    widgets: Widgets;
    variableDefinitions: Array<VariableDefinition>;
    alignmentLines: AlignmentLines;
    pendingSourceElementId?: SourceElementId;
    dataProviders: DataProviders;
    pages: Pages;
    transformations: Array<Transformation>;
}
export interface VariableDefinition {
    name: string;
    path: string;
    providerId: DataProviderId;
}
export type ElementId = bigint;
export type SourceElementId = bigint;
export type Pages = Array<Page>;
export type Widgets = Array<Widget>;
export interface Page {
    id: PageId;
    name: string;
    elements: Elements;
}
export type DataProvider = {
    __kind__: "localJSON";
    localJSON: {
        id: DataProviderId;
        content: string;
        name: string;
    };
} | {
    __kind__: "apiProvider";
    apiProvider: {
        id: DataProviderId;
        content: string;
        name: string;
    };
};
export type PageId = bigint;
export interface Element {
    x: number;
    y: number;
    id: ElementId;
    assignedVariables: Array<AssignedVariable>;
    widget: Widget;
}
export type AlignmentLines = Array<AlignmentLine>;
export interface backendInterface {
    getState(): Promise<BuilderState>;
    listAllStates(): Promise<Array<[Principal, BuilderState]>>;
    saveState(state: BuilderState): Promise<void>;
}
