import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LocationEntry {
    id: bigint;
    latitude: number;
    description: string;
    longitude: number;
    timestamp: bigint;
}
export interface backendInterface {
    addLocation(latitude: number, longitude: number, timestamp: bigint, description: string): Promise<bigint>;
    deleteLocation(id: bigint): Promise<void>;
    getAllLocations(): Promise<Array<LocationEntry>>;
    getLocation(id: bigint): Promise<LocationEntry>;
    updateLocation(id: bigint, latitude: number, longitude: number, timestamp: bigint, description: string): Promise<void>;
}
