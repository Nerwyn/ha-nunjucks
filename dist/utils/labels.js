import { initRegistry } from '../helpers';
export async function fetchLabelRegistry() {
    const hass = window.haNunjucks.hass;
    const labels = await hass.connection.sendMessagePromise({
        type: 'config/label_registry/list',
    });
    labels.sort((ent1, ent2) => ent1.name.localeCompare(ent2.name));
    const labelId = {};
    const name2LabelId = {};
    for (const label of labels) {
        labelId[label.label_id] = label;
        name2LabelId[label.name] = label.label_id;
    }
    window.haNunjucks.labelRegistry = {
        ...window.haNunjucks.labelRegistry,
        labelId,
        name2LabelId,
    };
}
export function labels(lookup_value) {
    const hass = window.haNunjucks.hass;
    try {
        if (!lookup_value) {
            initRegistry('labelRegistry');
            return Object.keys(window.haNunjucks.labelRegistry.labelId);
        }
        return (hass.entities[lookup_value]?.labels ??
            hass.devices[lookup_value]?.labels ??
            hass.areas[lookup_value]?.labels ??
            []);
    }
    catch {
        return [];
    }
}
export function label_id(lookup_value) {
    initRegistry('labelRegistry');
    return window.haNunjucks.labelRegistry.name2LabelId[lookup_value];
}
export function label_name(lookup_value) {
    initRegistry('labelRegistry');
    return window.haNunjucks.labelRegistry.labelId[lookup_value]?.name;
}
export function label_description(lookup_value) {
    initRegistry('labelRegistry');
    return window.haNunjucks.labelRegistry.labelId[lookup_value]?.description;
}
export function label_areas(label_name_or_id) {
    const hass = window.haNunjucks.hass;
    try {
        const areaIds = [];
        let labelId = undefined;
        if (label_name_or_id) {
            if (window.haNunjucks.labelRegistry.labelId[label_name_or_id]) {
                labelId = label_name_or_id;
            }
            else {
                labelId = label_id(label_name_or_id);
            }
            if (!labelId) {
                return [];
            }
            for (const areaId in hass.areas) {
                if ((hass.areas[areaId].labels ?? []).includes(labelId)) {
                    areaIds.push(areaId);
                }
            }
            areaIds.sort();
        }
        return areaIds;
    }
    catch {
        return [];
    }
}
export function label_devices(label_name_or_id) {
    const hass = window.haNunjucks.hass;
    try {
        const deviceIds = [];
        if (label_name_or_id) {
            let labelId = undefined;
            if (window.haNunjucks.labelRegistry.labelId[label_name_or_id]) {
                labelId = label_name_or_id;
            }
            else {
                labelId = label_id(label_name_or_id);
            }
            if (!labelId) {
                return [];
            }
            for (const devicesId in hass.devices) {
                if ((hass.devices[devicesId].labels ?? []).includes(labelId)) {
                    deviceIds.push(devicesId);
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
export function label_entities(label_name_or_id) {
    const hass = window.haNunjucks.hass;
    try {
        const entityIds = [];
        if (label_name_or_id) {
            let labelId = undefined;
            if (window.haNunjucks.labelRegistry.labelId[label_name_or_id]) {
                labelId = label_name_or_id;
            }
            else {
                labelId = label_id(label_name_or_id);
            }
            if (!labelId) {
                return [];
            }
            for (const entityId in hass.entities) {
                if ((hass.entities[entityId].labels ?? []).includes(labelId)) {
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
