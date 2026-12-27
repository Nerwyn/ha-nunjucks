export declare function fetchLabelRegistry(): Promise<void>;
export declare function labels(lookup_value?: string): string[];
export declare function label_id(lookup_value: string): string;
export declare function label_name(lookup_value: string): string;
export declare function label_description(lookup_value: string): string | undefined;
export declare function label_areas(label_name_or_id: string): string[];
export declare function label_devices(label_name_or_id: string): string[];
export declare function label_entities(label_name_or_id: string): string[];
