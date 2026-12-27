export declare function buildStatesObject(): void;
export declare function states(entity_id: string, rounded?: boolean | Record<string, boolean>, with_unit?: boolean): string | undefined;
export declare function is_state(entity_id: string, value: string | string[]): boolean;
export declare function state_attr(entity_id: string, attribute: string): any;
export declare function is_state_attr(entity_id: string, attribute: string, value: string): boolean;
export declare function has_value(entity_id: string): boolean;
