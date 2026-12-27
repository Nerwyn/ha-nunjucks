import { DeviceRegistryEntry } from '../models/interfaces/registries';
export declare function device_entities(device_id: string): string[];
export declare function device_attr(device_or_entity_id: string, attr_name: keyof DeviceRegistryEntry): any;
export declare function is_device_attr(device_or_entity_id: string, attr_name: keyof DeviceRegistryEntry, attr_value: string): boolean;
export declare function device_id(entity_id: string): string | undefined;
export declare function device_name(lookup_value: string): string | null | undefined;
