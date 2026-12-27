export function areas() {
    const hass = window.haNunjucks.hass;
    try {
        return Object.keys(hass.areas);
    }
    catch {
        return [];
    }
}
export function area_id(lookup_value) {
    const hass = window.haNunjucks.hass;
    try {
        if (lookup_value) {
            if (hass.entities[lookup_value]) {
                if (hass.entities[lookup_value].area_id) {
                    return hass.entities[lookup_value].area_id;
                }
                lookup_value = hass.entities[lookup_value].device_id ?? lookup_value;
            }
            if (hass.devices[lookup_value]) {
                return hass.devices[lookup_value].area_id;
            }
            for (const areaId in hass.areas) {
                if (hass.areas[areaId].name == lookup_value ||
                    hass.areas[areaId].aliases?.includes(lookup_value)) {
                    return areaId;
                }
            }
        }
        return undefined;
    }
    catch {
        return undefined;
    }
}
export function area_name(lookup_value) {
    const hass = window.haNunjucks.hass;
    try {
        if (lookup_value) {
            let areaId = lookup_value;
            if (hass.entities[lookup_value]) {
                areaId = hass.entities[lookup_value].area_id ?? areaId;
                lookup_value = hass.entities[lookup_value].device_id ?? lookup_value;
            }
            if (hass.devices[lookup_value]) {
                areaId = hass.devices[lookup_value].area_id ?? areaId;
            }
            if (hass.areas[areaId]) {
                return hass.areas[areaId].name;
            }
        }
        return undefined;
    }
    catch {
        return undefined;
    }
}
export function area_entities(area_name_or_id) {
    const hass = window.haNunjucks.hass;
    try {
        const entityIds = [];
        if (area_name_or_id) {
            let areaId = area_name_or_id;
            if (!hass.areas[area_name_or_id]) {
                areaId = area_id(area_name_or_id) ?? area_name_or_id;
            }
            const deviceIds = area_devices(area_name_or_id);
            for (const entityId in hass.entities) {
                if (deviceIds.includes(hass.entities[entityId].device_id) ||
                    hass.entities[entityId].area_id == areaId) {
                    entityIds.push(entityId);
                }
            }
            entityIds.sort();
        }
        return entityIds;
    }
    catch {
        return [];
    }
}
export function area_devices(area_name_or_id) {
    const hass = window.haNunjucks.hass;
    try {
        const deviceIds = [];
        if (area_name_or_id) {
            if (!(area_name_or_id in hass.areas)) {
                for (const areaId in hass.areas) {
                    if (hass.areas[areaId].name == area_name_or_id ||
                        hass.areas[areaId].aliases?.includes(area_name_or_id)) {
                        area_name_or_id = areaId;
                        break;
                    }
                }
            }
            for (const deviceId in hass.devices) {
                if (hass.devices[deviceId].area_id == area_name_or_id) {
                    deviceIds.push(deviceId);
                }
            }
            deviceIds.sort();
        }
        return deviceIds;
    }
    catch {
        return [];
    }
}
