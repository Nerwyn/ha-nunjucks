import { HassEntities, HassEntity } from 'home-assistant-js-websocket';
import { HomeAssistant } from '../models/interfaces/hass';
export declare function distance(hass: HomeAssistant, ...args: (string | HassEntity | number)[]): number | null | undefined;
export declare function closest(hass: HomeAssistant, ...args: (string | string[] | HassEntity | HassEntities)[]): import("home-assistant-js-websocket").HassEntityState | null;
