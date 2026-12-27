import { HassEntityState, HassEntityStates } from 'home-assistant-js-websocket';
export declare function distance(...args: (string | HassEntityState | number)[]): number | null | undefined;
export declare function closest(...args: (string | string[] | HassEntityState | HassEntityStates)[]): HassEntityState | null;
