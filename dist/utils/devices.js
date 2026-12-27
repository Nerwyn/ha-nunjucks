import { state_attr } from './states';
export function device_entities(device_id) {
    const hass = window.haNunjucks.hass;
    try {
        const res = [];
        if (device_id) {
            for (const entityId in hass.entities) {
                if (hass.entities[entityId].device_id == device_id) {
                    res.push(entityId);
                }
            }
        }
        return res;
    }
    catch {
        return [];
    }
}
export function device_attr(device_or_entity_id, attr_name) {
    const hass = window.haNunjucks.hass;
    try {
        return (hass.devices[device_or_entity_id]?.[attr_name] ??
            state_attr(device_or_entity_id, attr_name));
    }
    catch {
        return undefined;
    }
}
export function is_device_attr(device_or_entity_id, attr_name, attr_value) {
    const hass = window.haNunjucks.hass;
    try {
        if (attr_value != undefined) {
            return device_attr(device_or_entity_id, attr_name) == attr_value;
        }
        return false;
    }
    catch {
        return false;
    }
}
export function device_id(entity_id) {
    const hass = window.haNunjucks.hass;
    try {
        if (entity_id) {
            if (hass.entities[entity_id]) {
                return hass.entities[entity_id].device_id;
            }
            for (const deviceId in hass.devices) {
                const device = hass.devices[deviceId];
                if (device.name == entity_id || device.name_by_user == entity_id) {
                    return deviceId;
                }
            }
        }
        return undefined;
    }
    catch {
        return undefined;
    }
}
export function device_name(lookup_value) {
    const hass = window.haNunjucks.hass;
    try {
        if (hass.entities[lookup_value]) {
            lookup_value = hass.entities[lookup_value].device_id;
        }
        const device = hass.devices[lookup_value];
        if (device) {
            return device.name_by_user ?? device.name;
        }
        return undefined;
    }
    catch {
        return undefined;
    }
}
